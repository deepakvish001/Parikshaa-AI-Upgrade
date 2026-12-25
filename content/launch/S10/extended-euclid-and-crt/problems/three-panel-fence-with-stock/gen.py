import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

T, kind = A[1], A[2]
print(T)
for _ in range(T):
    if kind in ("small", "tight", "common", "same"):
        a, b, c = rng.randint(1, 9), rng.randint(1, 9), rng.randint(1, 9)
        if kind == "common":
            g = rng.randint(2, 4)
            a, b = g * rng.randint(1, 3), g * rng.randint(1, 3)
        if kind == "same":
            b = a
            if rng.random() < 0.5:
                c = a
        X, Y, Z = rng.randint(0, 20), rng.randint(0, 20), rng.randint(0, 15)
        n = rng.randint(1, 150)
        if kind == "tight":
            X, Y, Z = rng.randint(0, 5), rng.randint(0, 5), rng.randint(0, 5)
            n = max(1, a * rng.randint(0, X) + b * rng.randint(0, Y) + c * rng.randint(0, Z))
    else:
        Z = 10**5 // T
        a, b = rng.randint(1, 10**9), rng.randint(1, 10**9)
        c = rng.randint(1, 10**9)
        X, Y = 10**9 - rng.randint(0, 100), 10**9 - rng.randint(0, 100)
        n = 10**15 - rng.randint(0, 10**6)
        if kind == "unit":
            a, b, c = 1, 1, rng.randint(1, 3)
            n = 10**9 + rng.randint(0, 10**5)
        elif kind == "small_steps":
            a, b, c = rng.randint(1, 30), rng.randint(1, 30), rng.randint(1, 10**5)
            X = Y = 10**9
            n = rng.randint(10**9, 3 * 10**9)
        elif kind == "shared":
            g = rng.randint(2, 50)
            a, b = g * rng.randint(1, 1000), g * rng.randint(1, 1000)
            c = rng.randint(1, 10**5)
            n = rng.randint(10**10, 10**11)
        elif kind == "tight_big":
            a, b, c = rng.randint(1, 4 * 10**5), rng.randint(1, 4 * 10**5), rng.randint(1, 10**6)
            X, Y = rng.randint(10**8, 10**9), rng.randint(10**8, 10**9)
            n = a * X + b * Y + c * rng.randint(0, Z) - (a * rng.randint(0, 1000) + b * rng.randint(0, 1000))
    print(n, a, b, c, X, Y, Z)
