import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, q, share = A[1], A[2], A[3], A[4]
print(n, m, q)
v = [1 if rng.randrange(100) < share else 0 for _ in range(n)]
print(*v)
order = perm(n)
for i in range(m):
    if len(A) > 5 and i < n - 1:
        print(order[0], order[i + 1])
    else:
        print(rng.randint(1, n), rng.randint(1, n))
have = sum(v)
for _ in range(q):
    print(rng.randint(1, n), rng.randint(1, max(1, min(n, have + 1))))
