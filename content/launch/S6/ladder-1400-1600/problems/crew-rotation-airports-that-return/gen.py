import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
print(n)
if kind == "rand":
    print(*[rng.randint(1, n) for _ in range(n)])
elif kind == "perm":
    print(*perm(n))
elif kind == "chain":
    print(*([i + 1 for i in range(1, n)] + [n]))
else:
    print(*([i + 1 for i in range(1, n)] + [1]))
