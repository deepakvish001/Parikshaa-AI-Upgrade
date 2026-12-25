import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n = A[1], A[2]
B = 10**9
if kind == "tiny":
    a = arr(rng.randint(1, n), 1, rng.choice([3, 5, 8]))
elif kind == "powers":
    a = [2 ** rng.randint(0, 4) for _ in range(rng.randint(2, n))]
elif kind == "near":
    base = rng.randint(1, 5)
    a = [base * rng.choice([1, 2, 3, 4, 6]) for _ in range(rng.randint(2, n))]
elif kind == "random":
    a = arr(n, 1, B)
elif kind == "small":
    a = arr(n, 1, 6)
elif kind == "equal":
    a = [B] * n
elif kind == "ones":
    a = [1] * n
elif kind == "islands":
    a = []
    while len(a) < n:
        a += arr(rng.randint(5, 40), 100, 250)
        a.append(10**9)
    a = a[:n]
elif kind == "doubling":
    a = []
    while len(a) < n:
        k = rng.randint(10, 28)
        a += [1] + [2**i for i in range(k)]
    a = a[:n]
elif kind == "valley":
    a = []
    for i in range(n):
        a.append(1 + abs(i % 60 - 30) * rng.randint(1, 3) ** 3)
elif kind == "big":
    a = arr(n, 4 * 10**8, B)
elif kind == "split":
    a = [rng.choice([1, 2, 1000, 2000]) for _ in range(n)]
else:
    a = [int(1.5 ** (i % 45)) + 1 for i in range(n)]
print(len(a))
print(*a)
