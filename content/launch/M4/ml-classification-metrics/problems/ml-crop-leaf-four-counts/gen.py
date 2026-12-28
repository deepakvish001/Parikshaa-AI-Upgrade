import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "exact") else rng.randint(1, n)
    sick = {"rare": 0.05, "none": 0.0, "all": 1.0}.get(kind, rng.choice([0.2, 0.5, 0.8]))
    miss, noise = rng.choice([(0.1, 0.3), (0.5, 0.05), (0.3, 0.3), (1.0, 0.2)])
    truth = [1 if rng.random() < sick else 0 for _ in range(m)]
    guess = [(0 if rng.random() < miss else 1) if v else (1 if rng.random() < noise else 0) for v in truth]
    out += [str(m), " ".join(map(str, truth)), " ".join(map(str, guess))]
print("\n".join(out))
