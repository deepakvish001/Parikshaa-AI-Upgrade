import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]


def from_runs(lengths, c):
    out = []
    for x in lengths:
        out.append(c * x)
        c = "E" if c == "H" else "H"
    return "".join(out)


c = rng.choice("HE")
if kind == "random":
    s = "".join(rng.choice("HE") for _ in range(n))
elif kind == "same":
    s = c * n
elif kind == "alt":
    s = from_runs([1] * n, c)
elif kind == "short":
    k = rng.randint(1, max(1, n // 2))
    s = from_runs([rng.choice([1, 2, 2, 3]) for _ in range(k)], c)
elif kind in ("nolone", "onelone", "endlone"):
    ls, total = [], 0
    while total < n - 4:
        ls.append(rng.randint(2, 3))
        total += ls[-1]
    ls = ls or [2]
    if kind == "onelone":
        ls.insert(rng.randint(1, max(1, len(ls) - 1)), 1)
        ls.append(2)
    if kind == "endlone":
        if rng.randint(0, 1):
            ls = [1] + ls
        else:
            ls = ls + [1]
    s = from_runs(ls, c)
elif kind == "three":
    a, b, d = rng.choice([1, 2, n // 3 + 1]), rng.choice([1, 2, n // 3 + 1]), rng.choice([1, 2, n // 3 + 1])
    s = from_runs([a, b, d], c)
elif kind == "midthree":
    s = from_runs([n // 2, 1, n - n // 2 - 1], c)
else:
    x = rng.randint(1, max(1, n - 1))
    s = from_runs([x, max(1, n - x)], c)
print(s[:200000])
