import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, p, kind = A[1], A[2], A[3], A[4]
share = {"free": 0.0, "few": 0.12, "some": 0.3, "many": 0.6}.get(kind, 0.2)
rows = [["#" if rng.random() < share else "." for _ in range(m)] for _ in range(p)]
if kind == "legs":
    # long separate legs that meet only in one full row of the pattern
    rows = [["#" if j % 2 else "." for j in range(m)] for _ in range(p)]
    rows[rng.randint(0, p - 1)] = ["."] * m
elif kind == "snake":
    # full rows joined by one cell, now left, now right
    rows = [["."] * m if r % 2 == 0 else [("." if j == (0 if r % 4 == 1 else m - 1) else "#") for j in range(m)] for r in range(p)]
elif kind == "cut":
    rows[-1] = ["#"] * m
elif kind == "rocks":
    rows = [["#"] * m for _ in range(p)]
elif kind == "head":
    # the first row of the pattern is unlike the others
    rows = [["."] * m] + [["#" if j != r % m else "." for j in range(m)] for r in range(1, p)]
print(n, m, p)
for row in rows:
    print("".join(row))
