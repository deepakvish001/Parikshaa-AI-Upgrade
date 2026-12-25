import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, gap, top = A[1], A[2], A[3], A[4]
kind = A[5]
print(m, q)
print(*[rng.randint(1, top) if kind != "long" else 10 ** 6 for _ in range(m)])
t = 0
for i in range(q):
    t += rng.randint(0, gap)
    r = rng.randint(1, 100)
    k = rng.randint(1, m)
    cut = {"mix": 65, "flush": 50, "calm": 95, "long": 70, "cancel": 50}[kind]
    if r <= cut:
        print(t, "press", k, "".join(rng.choice("abcxyz") for _ in range(rng.randint(1, 8))))
    elif kind == "cancel" or (kind != "flush" and r <= cut + (100 - cut) // 2):
        print(t, "cancel", k)
    else:
        print(t, "flush", k)
