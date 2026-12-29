import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, s, room, q, kind = A[0], A[1], A[2], A[3], A[4]
kinds = {"mix": ["add", "times", "limit", "crash"], "calm": ["add", "times", "limit"], "crash": ["crash", "crash", "add", "limit"], "long": ["add", "times", "limit", "crash"]}[kind]
print(s, room, q)
wide = 0
for i in range(s):
    k = rng.choice(kinds)
    if k == "limit":
        print("limit", rng.randint(400, 1000) if kind == "long" else rng.randint(30, 120))
    elif k == "crash":
        print("crash", rng.randint(150, 400) if kind == "long" else rng.randint(7, 23))
    else:
        print(k, rng.randint(1, 3 if k == "times" else 20))
streams = 0
for i in range(q):
    if streams < 5 and rng.random() < (0.35 if kind == "long" else 0.12):
        streams += 1
        print("stream", rng.randint(400, 1000) if kind == "long" else rng.randint(1, 80))
    else:
        n = rng.randint(0, 40 if kind == "long" else 9)
        print(*["run"] + [rng.randint(0, 60) for _ in range(n)])
