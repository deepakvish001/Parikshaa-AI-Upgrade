import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

T, kind = A[1], A[2]
print(T)
M, B, N = 10**6, 10**9, 10**6
for i in range(T):
    if kind == "tiny":
        n = rng.randint(0, 8)
        a, d = rng.randint(-4, 4), rng.randint(-4, 4)
        b, e = rng.randint(-8, 8), rng.randint(-8, 8)
        c, f = rng.randint(1, 4), rng.randint(1, 4)
    elif kind == "parallel":
        n = rng.randint(0, 60)
        a, c = rng.randint(-9, 9), rng.randint(1, 7)
        k = rng.randint(1, 3)
        d, f = a * k, c * k
        b = rng.randint(-30, 30)
        e = b * k + rng.choice([0, 0, 1, -1, rng.randint(-20, 20)])
    elif kind == "cross":
        n = rng.randint(1, 80)
        c, f = rng.randint(1, 9), rng.randint(1, 9)
        x, y = rng.randint(0, n), rng.randint(-20, 20)
        a, d = rng.randint(-30, 30), rng.randint(-30, 30)
        b, e = y * c - a * x, y * f - d * x
    elif kind == "medium":
        n = rng.randint(100, 2000)
        a, d = rng.randint(-M, M), rng.randint(-M, M)
        b, e = rng.randint(-B, B), rng.randint(-B, B)
        c, f = rng.randint(1, 1000), rng.randint(1, M)
    elif kind == "huge":
        n = N - rng.randint(0, 3)
        c, f = rng.randint(1, 3), rng.randint(1, 3)
        a, d = M - rng.randint(0, 9), -M + rng.randint(0, 9)
        b, e = rng.choice([-B, B]), rng.choice([-B, B])
    elif kind == "deep":
        n = N - rng.randint(0, 3)
        u, v = 1, 1
        while u + v <= M:
            u, v = v, u + v
        a, c = u - rng.randint(0, 2), v
        d, f = u, v - rng.randint(0, 2)
        b, e = rng.randint(-B, B), rng.randint(-B, B)
    else:
        n = rng.randint(N // 2, N)
        a, d = rng.randint(-M, M), rng.randint(-M, M)
        b, e = rng.randint(-B, B), rng.randint(-B, B)
        c, f = rng.randint(1, M), rng.randint(1, M)
        if kind == "steep":
            c, f = rng.randint(1, 5), rng.randint(1, 5)
    print(n, a, b, c, d, e, f)
