import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


mode = A[1]
if mode == 0:
    n = rng.randint(1, 10)
    z = rng.choice([1, 2, 3])
    to = [0 if rng.randint(1, z + 2) <= 1 else rng.randint(1, n) for _ in range(n)]
elif mode == 1:
    n = 100000
    lab = perm(n)
    to = [0] * n
    for i in range(1, n):
        if rng.random() > 0.0002:
            to[lab[i] - 1] = lab[rng.randint(max(0, i - 5), i - 1)]
    for _ in range(50):
        to[rng.randint(0, n - 1)] = rng.randint(1, n)
else:
    n = 100000
    to = list(range(n))
print(n)
print(*to)
