import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, m, n, q, kind = A[0], A[1], A[2], A[3], A[4]
small = m <= 10
cap = [rng.randint(1, 30) if small else rng.randint(10**8, 10**9) for _ in range(m)]
if kind == "big":
    cap = [10**9] * m
print(m, n, q)
print(*cap)
def draw():
    if kind == "big":
        return rng.choice([65536, 100000, 50000, 3])
    return rng.randint(1, 5) if small else rng.randint(1, 100000)
for _ in range(n):
    print(1 if kind == "shared" else rng.randint(1, m), draw())
for _ in range(q):
    r = rng.random()
    if r < 0.6:
        t = rng.choice([65536, 100000, 70000, 2]) if kind == "big" else (rng.randint(1, 6) if small else rng.randint(1, 3000))
        print(1, rng.randint(1, n), t)
    elif r < 0.75:
        print(2, rng.randint(1, n), 1 if kind == "shared" else rng.randint(1, m))
    else:
        print(3, rng.randint(1, m), rng.randint(1, 10) if small else rng.randint(1, 10**9 if kind == "big" else 10**8))
