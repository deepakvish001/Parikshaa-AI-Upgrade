import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

lines, kind = A[1], A[2]
rows = []
left = 100000
for i in range(lines):
    if kind == "full":
        k = 100000 // lines
    elif kind == "one":
        k = 1
    elif kind == "gaps":
        k = rng.choice([0, 0, 0, 1, 2])
    elif kind == "long":
        k = 100000 if i == 0 else 0
    else:
        k = rng.randint(0, 6)
    if i == lines - 1:
        k = max(k, 1)
    k = max(0, min(k, left - 1 if i < lines - 1 else left))
    left -= k
    if kind == "zero":
        row = [0] * k
    elif kind == "refund":
        row = [-rng.randint(1, 1000) for _ in range(k)]
    elif kind == "long" or kind == "full":
        row = [1000] * k
    else:
        row = [rng.randint(-20, 100) for _ in range(k)]
    rows.append(" ".join(map(str, row)))
if kind == "gaps" and lines > 1:
    rows[0] = ""
print("\n".join(rows))
