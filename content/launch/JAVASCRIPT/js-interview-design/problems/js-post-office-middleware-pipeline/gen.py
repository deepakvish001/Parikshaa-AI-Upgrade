import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, p, kind = A[1], A[2], A[3]
kinds = {"plain": ["log", "add", "mul"], "stops": ["log", "add", "gate", "stop", "mul"], "errors": ["log", "boom", "safe", "add"], "twice": ["twice", "log", "add", "mul"], "waits": ["wait", "log", "add", "twice"]}.get(kind, ["log", "add", "mul", "gate", "wait", "boom", "safe", "twice", "stop"])
print(m, p)
for i in range(m):
    k = rng.choice(kinds)
    if k == "stop" and rng.random() < 0.7:
        k = "log"
    v = rng.randint(1, 6) if m <= 8 else rng.randint(1, 30)
    if k == "boom" and kind != "errors":
        v = rng.randint(3, 40)
    print(k, v)
top = 12 if m <= 8 else 1000
print(*[rng.randint(0, top) for _ in range(p)])
