import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        n, lo, hi = rng.randint(1, 5), -12, 12
    elif kind == "negative":
        n, lo, hi = rng.randint(1, 50), -400, -1
    elif kind == "half":
        n, lo, hi = rng.randint(1, 50), -400, 400
    else:
        n, lo, hi = rng.randint(30, 50), -400, 400
    a = [rng.randint(lo, hi) for _ in range(n)]
    if kind == "half":
        a = [max(-398, min(398, 4 * (x // 4) + rng.choice([2, 3]))) for x in a]
    print(n)
    print(*a)
