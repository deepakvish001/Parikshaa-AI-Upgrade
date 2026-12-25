import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, nmax, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = nmax if kind in ("full", "flat") else rng.randint(2, nmax)
    if kind in ("ties", "flat"):
        first = [rng.randint(5, 6 if kind == "ties" else 5) for _ in range(n)]
        second = [rng.randint(5, 6 if kind == "ties" else 5) for _ in range(n)]
        mark = rng.randint(10, 12) if kind == "ties" else 10
    elif kind == "star":
        first = [rng.randint(50, 90) for _ in range(n)]
        second = [rng.randint(50, 90) for _ in range(n)]
        s = rng.randrange(n)
        first[s] = second[s] = rng.randint(1, 9)
        mark = rng.randint(20, 150)
    else:
        first = [rng.randint(1, 100000) for _ in range(n)]
        second = [rng.randint(1, 100000) for _ in range(n)]
        mark = first[rng.randrange(n)] + second[rng.randrange(n)]
    print(n, mark)
    print(*first)
    print(*second)
