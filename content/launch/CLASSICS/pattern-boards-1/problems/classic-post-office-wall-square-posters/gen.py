import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "tiny":
    t = rng.randint(1, A[2])
    pairs = [(rng.randint(1, 6), rng.randint(1, 5)) for _ in range(t)]
    pairs = [p if rng.random() < 0.5 else p[::-1] for p in pairs]
elif kind == "large":
    pairs = [(rng.randint(8, 14), rng.randint(7, 14)) for _ in range(A[2])]
elif kind == "thin":
    pairs = [(rng.randint(10, 14), rng.randint(1, 4)) for _ in range(A[2])]
    pairs = [p if rng.random() < 0.5 else p[::-1] for p in pairs]
else:
    pairs = [(A[i], A[i + 1]) for i in range(2, len(A), 2)]
print(len(pairs))
for n, m in pairs:
    print(n, m)
