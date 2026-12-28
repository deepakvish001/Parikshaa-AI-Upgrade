import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    s = n if kind in ("full", "stiff", "even") else rng.randint(1, n)
    if kind == "stiff":
        p, q = [rng.randint(95, 100) for _ in range(s + 1)], [1] * s
        w = [1000 - rng.randint(0, 9) for _ in range(s)]
    elif kind == "even":
        p, q = [100] * (s + 1), [1] * s
        w = [1000 if i in (0, s - 1) else 0 for i in range(s)]
    elif kind == "tiny":
        p, q = [rng.randint(1, 3) for _ in range(s + 1)], [rng.randint(1, 2) for _ in range(s)]
        w = [rng.randint(-5, 9) for _ in range(s)]
    else:
        p, q = [rng.choice([1, 100, rng.randint(1, 100)]) for _ in range(s + 1)], [rng.choice([1, rng.randint(1, 100)]) for _ in range(s)]
        w = [rng.randint(-1000, 1000) for _ in range(s)]
    out += [str(s), " ".join(map(str, p)), " ".join(map(str, q)), " ".join(map(str, w))]
print("\n".join(out))
