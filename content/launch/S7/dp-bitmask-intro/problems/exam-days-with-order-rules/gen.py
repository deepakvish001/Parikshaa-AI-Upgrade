import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, top = A[1], A[2], A[3]
order = perm(n)
base = min(order)
pairs = []
for _ in range(m if n > 1 else 0):
    i, j = sorted(rng.sample(range(n), 2))
    pairs.append((order[i] - base + 1, order[j] - base + 1))
if len(A) > 4 and pairs:
    a, b = pairs[0]
    pairs[-1] = (b, a)
print(n, len(pairs))
for _ in range(n):
    print(*[rng.randint(0, top) for _ in range(n)])
for a, b in pairs:
    print(a, b)
