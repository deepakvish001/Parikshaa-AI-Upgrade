import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**9
if kind == "rand":
    k = rng.randint(1, n)
    top = max(3, n * 2)
    loans = []
    for _ in range(n):
        a = rng.randint(1, top)
        loans.append((a, a + rng.randint(0, 3)))
elif kind == "same":
    k = rng.randint(1, n)
    a = rng.randint(1, 5)
    loans = [(a, a + rng.randint(0, 2)) for _ in range(n)]
elif kind == "chain":
    k = max(1, n // 2)
    loans = []
    day = 1
    for _ in range(n):
        length = rng.randint(1, 3)
        loans.append((day, day + length - 1))
        day += length
    rng.shuffle(loans)
elif kind == "apart":
    k = rng.randint(1, n)
    step = big // (n + 1)
    loans = [(step * i + 1, step * i + 1) for i in range(n)]
    rng.shuffle(loans)
elif kind == "wide":
    k = max(1, rng.randint(1, n))
    loans = [(1, big) if i == 0 else (rng.randint(1, big), big) for i in range(n)]
elif kind == "few_starts":
    k = 2 if n > 1 else 1
    loans = []
    for _ in range(n):
        a = rng.choice([1, 4, 7])
        loans.append((a, a + rng.randint(0, 2)))
elif kind == "half":
    k = n // 2 or 1
    loans = []
    for _ in range(n):
        a = rng.randint(1, big - 2000)
        loans.append((a, a + rng.randint(0, 2000)))
else:
    k = 1 if kind == "one" else n
    loans = []
    for _ in range(n):
        a = rng.randint(1, big)
        loans.append((a, rng.randint(a, big)))
print(n, k)
for a, b in loans:
    print(a, b)
