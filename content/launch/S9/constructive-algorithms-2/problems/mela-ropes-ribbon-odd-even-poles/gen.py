import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
ropes = []
if kind == "path":
    ropes = [(i, i + 1) for i in range(1, n)]
    m = len(ropes)
elif kind == "star":
    ropes = [(1, i) for i in range(2, n + 1)]
    m = len(ropes)
elif kind == "twoparts":
    h = max(2, n // 2)
    for _ in range(m):
        lo, hi = (1, h) if rng.random() < 0.5 else (h + 1, n)
        if hi - lo >= 1:
            ropes.append(tuple(rng.sample(range(lo, hi + 1), 2)))
    m = len(ropes)
else:
    for i in range(2, n + 1):
        if kind == "connected" and len(ropes) < m:
            ropes.append((rng.randrange(1, i), i))
    while len(ropes) < m and n > 1:
        ropes.append(tuple(rng.sample(range(1, n + 1), 2)))
    m = len(ropes)
    rng.shuffle(ropes)
need_ = [0] * (n + 1)
mode = A[4]
if mode == "fit":
    for u, v in ropes:
        need_[u if rng.random() < 0.5 else v] ^= 1
elif mode == "off":
    for u, v in ropes:
        need_[u if rng.random() < 0.5 else v] ^= 1
    i, j = rng.sample(range(1, n + 1), 2)
    need_[i] ^= 1
    need_[j] ^= 1
elif mode == "half":
    for i in range(n // 2 + 1, n + 1):
        need_[i] = 1
    if sum(need_) % 2 != m % 2:
        need_[1] ^= 1
else:
    for i in range(1, n + 1):
        need_[i] = rng.randrange(2)
print(n, m)
print(*need_[1:])
for u, v in ropes:
    print(u, v)
