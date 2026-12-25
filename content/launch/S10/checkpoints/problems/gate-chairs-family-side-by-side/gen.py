import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
q = min(n + 3, 50000)
if kind == "full":
    chair = rng.sample(range(1, n + 1), n)
elif kind == "left_to_right":
    chair = list(range(1, n + 1))[: max(1, n * 2 // 3)]
elif kind == "right_end":
    chair = rng.sample(range(1, n // 2 + 2), max(1, n // 3))
elif kind == "tiny":
    chair = rng.sample(range(1, n + 1), 1)
else:
    chair = rng.sample(range(1, n + 1), rng.randint(max(1, n // 4), n))
chair = [c for c in chair if c <= n]
if kind == "left_to_right" or kind == "tiny":
    fam = [rng.randint(max(1, n // 4), n) for _ in range(q)]
else:
    fam = [rng.choice([rng.randint(1, max(1, n // 6)), rng.randint(1, n + 2), 1]) for _ in range(q)]
print(n, len(chair), len(fam))
print(*chair)
print(*fam)
