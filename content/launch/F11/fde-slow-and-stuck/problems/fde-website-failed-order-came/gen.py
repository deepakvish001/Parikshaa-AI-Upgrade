import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    save, back = rng.randint(1, 3), rng.randint(1, 2)
    usual = save + back + rng.randint(2, 5)
    most = rng.choice([3, 5, 30, 30])
    clock, requests = 0, []
    for i in range(n if n >= 60 else rng.randint(0, n)):
        clock += rng.randint(0, 2) if kind == "line" else rng.randint(0, 14)
        until = clock + (usual + rng.randint(0, 3) if kind == "tight" else rng.randint(6, 16))
        room = until - clock - save - back
        ask = []
        for _ in range(2):
            takes = rng.randint(1, 4)
            if rng.random() < (0.4 if kind == "slow" else 0.12):
                takes = rng.randint(8, 60)
            if kind == "tight":
                takes = max(1, room // 2 + rng.randint(-1, 1))
            ask.append([takes, "no" if rng.random() < 0.12 else "yes"])
        requests.append({"id": 100 + i, "at": clock, "until": until, "paper": ask[0], "press": ask[1]})
    print(json.dumps({"usual": usual, "most": most, "save": save, "back": back, "requests": requests}))
