import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = kind == "big"
limit = 10**6 if big else rng.randint(1, 12)
window = 10**9 if big else rng.randint(1, 10)
if kind == "edge":
    window = rng.randint(2, 4)
print(limit, window, q)
t = 10**12 - q * 10**9 if big else 0
for i in range(q):
    if kind == "frozen":
        step = 0
    elif kind == "edge":
        step = rng.choice([0, window - 1, window, window + 1, 1])
    elif kind == "gap":
        step = 0 if i % 4 else window * 2
    elif big:
        step = rng.choice([0, 1, window // 3, window])
    else:
        step = rng.randint(0, 3)
    t += step
    if big:
        p = rng.randint(1, limit // 3)
    elif kind == "unit":
        p = 1
    elif kind == "gap":
        p = 1 if i % 4 != 0 else rng.randint(1, limit)
    else:
        p = rng.randint(1, max(1, limit // 2 + 1))
    k = 1 if kind == "single" else rng.randint(1, 8) if kind != "crowd" else 8
    print(t, p, k)
