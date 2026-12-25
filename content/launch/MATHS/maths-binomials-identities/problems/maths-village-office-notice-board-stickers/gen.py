import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "fix":
    print((len(A) - 2) // 3)
    for i in range(2, len(A), 3):
        print(A[i], A[i + 1], A[i + 2])
    t = 0
else:
    t = A[2]
    print(t)
for i in range(t):
    g = rng.randint(0, 1)
    if kind == "tiny":
        n = rng.randint(1, 4)
        m = rng.randint(0, n * n)
    elif kind == "odd":
        n = rng.choice([1, 3, 3])
        m = rng.randint(0, n * n)
    elif kind == "even":
        n = rng.choice([2, 4, 4])
        m = rng.randint(0, n * n)
    elif kind == "glass":
        n, g = rng.randint(2, 4), 1
        m = rng.randint(0, n * n)
    elif kind == "mid":
        n = rng.randint(5, 40)
        m = rng.randint(0, n * n)
    elif kind == "big":
        n = rng.randint(990, 1000)
        m = n * n // 2 + rng.randint(-2000, 2000)
    elif kind == "bigodd":
        n = rng.choice([999, 997, 995])
        m = n * n // 2 + rng.randint(-3000, 3000)
    elif kind == "ends":
        n = rng.randint(1, 1000)
        m = rng.choice([0, 1, 2, n, n * n - 1, n * n])
        m = min(m, n * n)
    else:
        n, g = 999, 1
        m = 999 * 999 // 2 - i
    print(n, m, g)
