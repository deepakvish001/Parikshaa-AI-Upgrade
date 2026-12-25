import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
n, d = A[1], A[2]
pool = []
while len(pool) < d:
    w = "".join(rng.choice("abcdefgh") for _ in range(rng.randint(1, 5)))
    if w not in pool:
        pool.append(w)
k = rng.randint(1, max(1, min(d, 5)))
if kind == "equal":
    names = pool * max(1, n // d)
    rng.shuffle(names)
elif kind == "bigk":
    names = [rng.choice(pool) for _ in range(n)]
    k = d + rng.randint(0, 3)
elif kind == "one":
    names = [rng.choice(pool) for _ in range(n)]
    k = 1
else:
    names = [rng.choice(pool) for _ in range(n)]
print(k)
print(" ".join(names) or "-")
