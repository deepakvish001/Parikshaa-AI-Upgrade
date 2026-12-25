import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = hi if kind == "full" else rng.randint(0, hi)
    secs = ["AB"] if kind == "onesec" else ["A", "AB", "B", "SCI", "Z"]
    top = 3 if kind == "small" else 30 if kind == "mid" else 999
    print(n, *[f"{rng.choice(secs)}-{rng.randint(1, top)}-{rng.randint(1, top)}" for _ in range(n)])
