import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, S, kind = A[1], A[2], A[3]
P = 998244353
if kind == "ones":
    n = S
if n > S:
    n = S
if kind == "onebig" and n > 1:
    sizes = [S - (n - 1)] + [1] * (n - 1)
    rng.shuffle(sizes)
elif kind == "equal":
    sizes = [S // n] * n
else:
    cuts = sorted(rng.sample(range(1, S), n - 1)) if n > 1 else []
    sizes = [b - a for a, b in zip([0] + cuts, cuts + [S])]
hi = 2 if kind in ("tiny", "sparse") else P - 1
print(n)
for d in sizes:
    w = [rng.randint(0, hi) for _ in range(d + 1)]
    if kind == "fixed":
        w = [0] * d + [1]
    if kind == "sparse":
        w = [v if rng.random() < 0.4 else 0 for v in w]
    if kind == "big":
        w = [P - 1] * (d + 1)
    print(d, *w)
