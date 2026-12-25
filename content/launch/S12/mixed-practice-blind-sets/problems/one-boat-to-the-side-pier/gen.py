import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
d, hi = A[3], A[4]
if kind == "random":
    boats = [(rng.randint(1, hi), rng.randint(1, hi)) for _ in range(n)]
elif kind == "equal":
    boats = [(hi, hi)] * n
elif kind == "ratio":
    boats = [(k, k) for k in (rng.randint(1, hi) for _ in range(n))]
elif kind == "heavyslow":
    boats = [(k, min(hi, k + rng.randint(0, 2))) for k in (rng.randint(1, hi) for _ in range(n))]
elif kind == "onebig":
    boats = [(1, rng.randint(1, hi)) for _ in range(n - 1)] + [(hi, 1)]
elif kind == "light":
    boats = [(rng.randint(1, hi), 1) for _ in range(n)]
else:
    boats = [(rng.choice([1, hi]), rng.choice([1, hi])) for _ in range(n)]
rng.shuffle(boats)
print(n, d)
for t, w in boats:
    print(t, w)
