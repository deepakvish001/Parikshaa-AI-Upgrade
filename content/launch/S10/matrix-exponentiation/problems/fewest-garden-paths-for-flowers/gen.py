import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kt, wt, tt, kind = A[1], A[2], A[3], A[4]
k = rng.randint(1, kt)
target = rng.randint(1, tt)
paths = []
if kind == "random":
    for u in range(1, k + 1):
        paths.append((u, rng.randint(1, k), rng.randint(0, wt)))
    for _ in range(rng.randint(0, 2 * k)):
        paths.append((rng.randint(1, k), rng.randint(1, k), rng.randint(0, wt)))
elif kind == "ring":
    for u in range(1, k + 1):
        paths.append((u, u % k + 1, rng.randint(0, wt)))
elif kind == "dag":
    for u in range(1, k + 1):
        paths.append((u, min(u + 1, k), rng.randint(0, wt) if u < k else 0))
        paths.append((u, rng.randint(u, k), rng.randint(0, wt) if u < k else 0))
elif kind == "parallel":
    for u in range(1, k + 1):
        v = u % k + 1
        paths += [(u, v, wt), (u, v, 0)]
elif kind == "slow":
    k, target = kt, tt
    paths = [(u, u % k + 1, 1 if u == k else 0) for u in range(1, k + 1)]
elif kind == "dense":
    k, target = kt, tt
    paths = [(u, v, wt - rng.randint(0, 9)) for u in range(1, k + 1) for v in range(1, k + 1)][:3000]
elif kind == "late":
    k, target = kt, tt
    paths = [(u, u + 1, 0) for u in range(1, k)] + [(k, k, rng.randint(1, wt)), (1, 1, 0)]
elif kind == "stuck":
    k, target = kt, tt
    paths = [(u, rng.randint(u + 1, k), wt) for u in range(1, k)] + [(k, k, 0)]
rng.shuffle(paths)
print(k, len(paths), target)
for p in paths:
    print(*p)
