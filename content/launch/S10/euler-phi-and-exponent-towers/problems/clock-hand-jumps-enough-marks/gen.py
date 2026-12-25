import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
q = A[3]
divs = sorted(set(d for i in range(1, int(n ** 0.5) + 1) if n % i == 0 for d in (i, n // i)))
need = []
for i in range(q):
    if kind == "exact":
        need.append(rng.choice(divs))
    elif kind == "near":
        need.append(min(n, max(1, rng.choice(divs) + rng.choice((-1, 0, 1)))))
    elif kind == "small":
        need.append(rng.randint(1, min(n, 60)))
    elif kind == "top":
        need.append(n - rng.randint(0, min(n - 1, 3)))
    else:
        need.append(rng.randint(1, n))
print(n, q)
print(*need)
