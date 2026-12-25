import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    q = rng.randint(1, 8)
    print(q)
    print(*[rng.randint(1, A[2]) for _ in range(q)])
else:
    q = 100000
    print(q)
    if kind == "all":
        ns = [rng.randint(1, 3000) for _ in range(q)]
    elif kind == "high":
        ns = [rng.randint(2500, 3000) for _ in range(q)]
    elif kind == "same":
        ns = [3000 - rng.randint(0, 2)] * q
    else:
        ns = [3000 - i % 3000 for i in range(q)]
    ns[0] = 3000
    print(*ns)
