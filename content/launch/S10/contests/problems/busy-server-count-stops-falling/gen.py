import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
p = perm(n)
if kind == "random":
    to = [rng.randint(1, n) for _ in range(n)]
else:
    to = [0] * n
    if kind == "cycle":
        for i in range(n):
            to[p[i] - 1] = p[(i + 1) % n]
    elif kind == "self":
        to = list(range(1, n + 1))
    elif kind == "star":
        to = [p[0]] * n
    elif kind == "path":
        for i in range(n):
            to[p[i] - 1] = p[max(0, i - 1)]
    elif kind == "rho":
        c = rng.randint(1, max(1, n // 3))
        for i in range(n):
            to[p[i] - 1] = p[i - 1] if i else p[c - 1]
    elif kind == "branches":
        c = rng.randint(1, max(1, n // 4))
        for i in range(n):
            if i < c:
                to[p[i] - 1] = p[(i + 1) % c]
            elif rng.random() < 0.7:
                to[p[i] - 1] = p[i - 1]
            else:
                to[p[i] - 1] = p[rng.randrange(i)]
    else:
        for i in range(n):
            to[p[i] - 1] = p[max(0, i - 2)]
print(n)
print(*to)
