import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
names = ["PB-10", "HR-26", "UP-14", "DL-01", "RJ-14", "पनीर-2"]
print(t)
for _ in range(t):
    trucks = rng.sample(names, rng.randint(1, 2 if n < 20 else 6))
    count = rng.randint(0, n) if n < 60 else n
    pairs = [(rng.choice(trucks), k + 1) for k in range(count)]
    letters, fails, newest = [], [], {}
    for truck, k in pairs:
        one = {"id": "d%d" % (rng.randint(1, 9) * 1000 + k), "truck": truck, "n": k, "tries": rng.randint(1, 5)}
        if rng.random() < 0.5:
            one.update(kind="target", value=rng.randint(-30, 10))
        else:
            one.update(kind="opened", value=rng.randint(1, 20))
        letters.append(one)
        if rng.random() < ({"fail": 0.25, "calm": 0}.get(kind, 0.08) if n < 60 else 2 / n):
            fails.append(one["id"])
    for truck in trucks:
        if rng.random() < 0.7:
            newest[truck] = rng.randint(1, count + 1)
    if kind != "calm":
        rng.shuffle(letters)
    print(json.dumps({"letters": letters, "newest": newest, "fails": fails}))
