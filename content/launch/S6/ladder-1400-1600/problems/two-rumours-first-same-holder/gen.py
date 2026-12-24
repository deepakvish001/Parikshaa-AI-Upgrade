import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, q, kind = A[1], A[2], A[3]
print(n, q)
if kind == "ring":
    nxt = [i + 1 for i in range(1, n)] + [1]
elif kind == "line":
    nxt = [1] + [i - 1 for i in range(2, n + 1)]
elif kind == "perm":
    nxt = perm(n)
elif kind == "few":
    nxt = [rng.randint(1, min(n, 3)) for _ in range(n)]
else:
    nxt = [rng.randint(1, n) for _ in range(n)]
print(*nxt)
for _ in range(q):
    print(rng.randint(1, n), rng.randint(1, n))
