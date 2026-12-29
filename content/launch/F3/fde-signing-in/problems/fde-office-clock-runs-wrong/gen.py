import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from email.utils import formatdate
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    pc = 1798515000000 + rng.randint(-10 ** 10, 10 ** 10)
    ahead = rng.choice([420000, -420000, 0, 1500, -86400000, rng.randint(-600000, 600000)])
    replies = []
    for _ in range(rng.randint(0, n)):
        pc += rng.randint(1000, 90000)
        if rng.random() < (0.25 if kind == "set" else 0.05):
            step = rng.choice([-300000, 60000, 420000, -5000])
            pc += step
            ahead -= step
        go = rng.choice([40, 60, 60, 90, 200, 801] if kind != "slow" else [60, 2000, 9001, 20000])
        come = rng.choice([40, 60, 60, 90, 201] if kind != "slow" else [60, 1000, 8000, 25001])
        sent, back = pc, pc + go + come
        headers = {"Content-Type": "application/json"}
        r = rng.random()
        date = (sent + go + ahead) // 1000
        if r < 0.1 or (kind == "stored" and r < 0.45):
            headers["Age"] = str(rng.choice([0, 30, 3600]))
            date -= int(headers["Age"])
        headers["Date"] = formatdate(date, usegmt=True)
        r = rng.random()
        if r < 0.06:
            headers["Date"] = rng.choice(["0", "", "soon", "-1"])
        elif r < 0.1:
            del headers["Date"]
        elif r < 0.17:
            back = sent - rng.choice([1, 200, 300000])
        replies.append({"sent": sent, "back": back, "headers": headers})
        pc = max(pc, back)
    print(json.dumps({"now": pc + rng.randint(0, 60000), "replies": replies}))
