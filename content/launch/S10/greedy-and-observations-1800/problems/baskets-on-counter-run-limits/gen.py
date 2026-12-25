import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
m = rng.randint(1, min(8, n))
if kind in ("edge", "over", "two"):
    m = min(2, n)
if kind == "many":
    m = min(8, n)
def split(total, parts):
    cut = sorted(rng.sample(range(1, total), parts - 1))
    return [b - a for a, b in zip([0] + cut, cut + [total])]
c = split(n, m)
lim = [rng.randint(1, 3) for _ in range(m)]
if kind == "one":
    lim = [1] * m
if kind == "big":
    lim = [rng.randint(1, 100000) for _ in range(m)]
if kind == "mix":
    lim = [rng.choice([1, 1, 2, 50]) for _ in range(m)]
if kind in ("edge", "over") and m == 2:
    k = rng.randint(1, 4)
    other = max(1, (n - k) // (k + 1))
    big = k * (other + 1) + (1 if kind == "over" else 0)
    c = [other, big]
    lim = [rng.randint(1, 3), k]
    if rng.random() < 0.5:
        c, lim = c[::-1], lim[::-1]
if kind == "tight" and m >= 2:
    lim = [rng.randint(1, 3) for _ in range(m)]
    i = rng.randrange(m)
    others = max(m - 1, n // (lim[i] + 1))
    big = max(1, min(lim[i] * (others + 1), n - others))
    c = split(others, m - 1)
    c.insert(i, big)
if sum(c) > 100000:
    top = c.index(max(c))
    c[top] -= sum(c) - 100000
print(len(c))
print(*c)
print(*lim)
