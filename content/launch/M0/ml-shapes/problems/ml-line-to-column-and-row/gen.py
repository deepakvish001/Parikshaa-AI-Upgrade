import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    row = [rng.randint(0, 100) for _ in range(m)]
    if kind == "equal":
        row = [row[0]] * m
    if kind == "sorted":
        row.sort(reverse=rng.random() < 0.5)
    if kind == "two":
        row = [rng.choice([0, 100]) for _ in range(m)]
    out += [str(m), " ".join(map(str, row))]
print("\n".join(out))
