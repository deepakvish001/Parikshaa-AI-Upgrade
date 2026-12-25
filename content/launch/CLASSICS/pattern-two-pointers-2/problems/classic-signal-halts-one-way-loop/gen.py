import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, kind = A[1], A[2], A[3]


def one(n):
    if kind == "small":
        k = rng.choice([1, 2, 3])
        return [rng.choice([-1, 1]) * rng.randint(1, k) for _ in range(n)]
    if kind == "onesign":
        s = rng.choice([-1, 1])
        return [s * rng.randint(1, 2 * n) for _ in range(n)]
    if kind == "selfish":
        a = [rng.choice([-1, 1]) * n for _ in range(n)]
        for _ in range(rng.randint(0, 2)):
            a[rng.randrange(n)] = rng.choice([-1, 1]) * rng.randint(1, n)
        return a
    if kind == "flip":
        return [1 if i % 2 == 0 else -1 for i in range(n)]
    if kind == "big":
        return [rng.choice([-1, 1]) * rng.randint(10**8, 10**9) for _ in range(n)]
    if kind == "chain":
        return [1] * (n - 1) + [n * (10**9 // n)]
    if kind == "chainback":
        return [-n * (10**9 // n)] + [-1] * (n - 1)
    if kind == "turnend":
        return [1] * (n - 1) + [-1]
    if kind == "allforward":
        return [1] * n
    if kind == "allback":
        return [-1] * n
    if kind == "latepair":
        if n < 3:
            return [1] * n
        return [1] * (n - 1) + [n - 1]
    if kind == "negpair":
        if n < 3:
            return [-1] * n
        return [-(n - 1)] + [-1] * (n - 1)
    raise ValueError(kind)


print(t)
for _ in range(t):
    a = one(n)
    print(len(a))
    print(*a)
