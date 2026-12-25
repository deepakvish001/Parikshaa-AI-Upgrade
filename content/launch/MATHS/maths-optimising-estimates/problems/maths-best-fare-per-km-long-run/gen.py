import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
n, L = int(A[2]), int(A[3])
if kind == "small":
    top = int(A[4])
    fare = arr(n, 1, top)
    km = arr(n, 1, top)
elif kind == "random":
    fare = arr(n, 1, 10**6)
    km = arr(n, 1, 10**6)
elif kind == "ends":
    fare = [rng.randint(1, 3) for _ in range(n)]
    km = [10] * n
    start = rng.randint(0, n - (2 * L - 1))
    for j in range(start, start + 2 * L - 1):
        fare[j] = 500
    fare[start] = fare[start + 2 * L - 2] = 1000
    fare = [v * 1000 for v in fare]
    km = [v * 100000 for v in km]
    km = [min(v, 10**6) for v in km]
elif kind == "big":
    fare = arr(n, 999000, 10**6)
    km = arr(n, 999000, 10**6)
elif kind == "equal":
    r = rng.randint(1, 1000)
    km = arr(n, 1, 1000)
    fare = [r * v for v in km]
elif kind == "close":
    km = arr(n, 999000, 10**6)
    fare = [v - rng.randint(0, 2) for v in km]
elif kind == "rising":
    fare = [1 + i * (10**6 - 1) // max(1, n - 1) for i in range(n)]
    km = [10**6 - v + 1 for v in fare]
print(n, L)
print(*fare)
print(*km)
