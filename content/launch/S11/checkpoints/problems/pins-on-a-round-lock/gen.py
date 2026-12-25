import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
n, k = A[1], A[2]


def blocks(n, lo, hi):
    out = []
    c = rng.choice("UD")
    while len(out) < n:
        out.extend(c * rng.randint(lo, hi))
        c = "D" if c == "U" else "U"
    return out[:n]


if kind == "random":
    s = [rng.choice("UD") for _ in range(n)]
elif kind == "equal":
    s = [rng.choice("UD")] * n
elif kind == "one":
    c = rng.choice("UD")
    s = [c] * n
    s[rng.randrange(n)] = "D" if c == "U" else "U"
elif kind == "alternate":
    s = ["UD"[i % 2] for i in range(n)]
    for _ in range(rng.randint(0, 2)):
        i = rng.randrange(n)
        s[i] = "D" if s[i] == "U" else "U"
elif kind == "blocks":
    s = blocks(n, 1, 2 * k + 1)
elif kind == "exact":
    s = blocks(n, k, k)
else:
    s = blocks(n, max(1, k - 1), 3 * k)
if kind not in ("equal", "alternate"):
    r = rng.randrange(n)
    s = s[r:] + s[:r]
print(n, k)
print("".join(s))
