import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, size, limit, desks, kind = A[0], A[1], A[2], A[3], A[4], A[5]
names = [f"d{i + 1}" for i in range(desks)]
out = []
for _ in range(n):
    d = rng.choice(names)
    r = rng.random()
    if r < 0.12:
        out.append(f"crash {d}")
    elif r < (0.45 if kind == "cuts" else 0.2):
        out.append(f"cut {d} {rng.choice(['before', 'after'])}")
    elif r < (0.6 if kind == "races" else 0.5 if kind == "cuts" else 0.3):
        ms = [str(rng.choice([1, size, rng.randint(1, min(1000, 2 * size))])) for _ in range(rng.randint(1, 5))]
        out.append(f"race {d} {' '.join(ms)}")
    else:
        out.append(f"take {d}")
print(len(out) + 1)
print(size, limit)
print("\n".join(out))
