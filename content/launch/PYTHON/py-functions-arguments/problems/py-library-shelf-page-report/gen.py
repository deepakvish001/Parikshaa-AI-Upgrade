import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
lines = [str(n)]
for _ in range(n):
    name = "".join(rng.choice("abcde") for _ in range(rng.randint(1, 8)))
    c = rng.randint(0, k)
    if kind == "full": c = k
    if kind == "gaps" and rng.random() < 0.5: c = 0
    if kind == "bare": c = 0
    hi = 5 if kind == "same" else 100000
    lines.append(" ".join([name, str(c)] + [str(rng.randint(1, hi)) for _ in range(c)]))
print("\n".join(lines))
