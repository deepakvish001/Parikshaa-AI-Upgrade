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
    n = rng.randint(2, 8)
    m = rng.randint(0, 12)
    pairs = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(m)]
    pairs = [(a, b) for a, b in pairs if a != b]
elif mode == 1:
    n = 50000
    lab = [1] + [x + 1 for x in perm(n - 2)] + [n]
    pairs = [(lab[i], lab[i + 1]) for i in range(0, n - 1)]
    for _ in range(50000 - len(pairs)):
        i = rng.randint(0, n - 3)
        pairs.append((lab[i], lab[i + 2]))
else:
    n = 50000
    pairs = [(i, i + 1) for i in range(1, n)]
print(n, len(pairs))
for a, b in pairs:
    print(a, b)
