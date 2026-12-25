import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
g = perm(n)
if kind == "sorted":
    g = list(range(1, n + 1))
elif kind == "reversed":
    g = list(range(n, 0, -1))
elif kind == "shifted":
    k = rng.randint(1, n)
    g = [(i + k) % n + 1 for i in range(n)]
print(n)
print(*g)
