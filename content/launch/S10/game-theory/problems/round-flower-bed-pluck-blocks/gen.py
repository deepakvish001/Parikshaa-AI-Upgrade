import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, t, top, kind = A[1], A[2], A[3], A[4]
sizes = rng.sample(range(1, min(top, n - 1) + 1), min(t, min(top, n - 1)))
ring = ["."] * n
if kind == "random":
    ring = ["#" if rng.random() < 0.2 else "." for _ in range(n)]
elif kind == "full":
    pass
elif kind == "one":
    ring[rng.randrange(n)] = "#"
elif kind == "wrap":
    for _ in range(2):
        ring[rng.randrange(n // 3, max(n // 3 + 1, 2 * n // 3))] = "#"
elif kind == "comb":
    step = rng.randint(2, max(2, n // 3))
    for i in range(rng.randrange(step), n, step):
        ring[i] = "#"
elif kind == "empty":
    ring = ["#"] * n
print(n, len(sizes))
print(*sizes)
print("".join(ring))
