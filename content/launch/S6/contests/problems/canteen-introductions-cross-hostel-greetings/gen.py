import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, kind = A[1], A[2], A[3]
if kind == "one":
    hostel = [rng.randint(1, min(n, 9))] * n
elif kind == "two":
    hostel = [rng.randint(1, 2) for _ in range(n)]
elif kind in ("distinct", "grow", "chain"):
    hostel = perm(n)
elif kind == "few":
    hostel = [rng.randint(1, 3) for _ in range(n)]
else:
    hostel = [rng.randint(1, max(1, n // 3)) for _ in range(n)]
pairs = []
if kind == "grow":
    pairs = [(i, 1) for i in range(2, n + 1)]
elif kind == "chain":
    pairs = [(i, i + 1) for i in range(1, n)]
elif kind == "balanced":
    step = 1
    while step < n:
        for i in range(1, n - step + 1, 2 * step):
            pairs.append((i, i + step))
        step *= 2
elif kind == "repeat":
    half = max(2, n // 2)
    pairs = [(i, i + 1) for i in range(1, half)]
    while len(pairs) < m:
        x, y = rng.sample(range(1, half + 1), 2)
        pairs.append((x, y))
while len(pairs) < m:
    x, y = rng.sample(range(1, n + 1), 2)
    pairs.append((x, y))
pairs = pairs[:m]
print(n, len(pairs))
print(*hostel)
for x, y in pairs:
    print(x, y)
