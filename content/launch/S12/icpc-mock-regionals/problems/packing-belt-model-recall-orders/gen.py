import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
ops = []
if kind == "mix":
    models = rng.randint(1, 4)
    for _ in range(q):
        k = rng.choice([1, 1, 1, 2, 3, 4])
        ops.append((k, rng.randint(1, models) if k in (1, 4) else 0))
elif kind == "one":
    for _ in range(q):
        k = rng.choice([1, 1, 2, 3, 4])
        ops.append((k, 1 if k in (1, 4) else 0))
elif kind == "takes":
    ops = [(1, rng.randint(1, 3)) for _ in range(q // 2)]
    ops += [(4, rng.randint(1, 3))]
    ops += [(rng.choice([2, 3]), 0) for _ in range(q - len(ops))]
elif kind == "norec":
    for _ in range(q):
        k = rng.choice([1, 1, 2, 3])
        ops.append((k, rng.randint(1, 100000) if k == 1 else 0))
elif kind == "recalls":
    ops = [(1, 1) for _ in range(q // 2)]
    ops += [(4, rng.randint(2, 100000)) for _ in range(q - len(ops) - 2)]
    ops += [(2, 0), (3, 0)]
elif kind == "dead":
    ops = [(1, 1), (1, 2)]
    ops += [(1, 3) for _ in range(q // 2)]
    ops += [(1, 2), (4, 3)]
    ops += [(rng.choice([2, 3]), 0) for _ in range(q - len(ops))]
else:
    while len(ops) < q:
        ops += [(1, 7), (1, 8), (4, 7), (3, 0), (1, 7), (2, 0)]
ops = ops[:q]
print(len(ops))
for k, t in ops:
    print(k, t)
