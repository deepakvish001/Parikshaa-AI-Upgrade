import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
abc = "abcXYZ0123-"
rows = [str(q)]
for _ in range(q):
    if kind == "max":
        n, w = 60, 60
    elif kind == "cut":
        n, w = 60, rng.randint(0, 3)
    elif kind == "short":
        n, w = rng.randint(1, 5), rng.randint(40, 60)
    elif kind == "exact":
        n = rng.randint(1, 60)
        w = max(0, n + rng.randint(-1, 1))
        w = min(w, 60)
    else:
        n, w = rng.randint(1, 8), rng.randint(0, 9)
    rows.append(f"{w} " + "".join(rng.choice(abc) for _ in range(n)))
print("\n".join(rows))
