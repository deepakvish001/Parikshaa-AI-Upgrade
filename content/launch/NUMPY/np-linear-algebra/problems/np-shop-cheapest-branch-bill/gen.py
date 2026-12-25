import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


t, size, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    if kind == "full":
        c = p = s = size
    else:
        c, p, s = rng.randint(1, size), rng.randint(1, size), rng.randint(1, size)
    q_hi, pr_hi = (100, 1000) if kind in ("full", "mix") else (2, 2)
    print(c, p, s)
    for _ in range(c):
        print(*arr(p, 0, q_hi))
    for _ in range(p):
        print(*arr(s, 1, pr_hi))
