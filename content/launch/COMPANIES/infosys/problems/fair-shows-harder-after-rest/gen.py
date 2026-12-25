import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big, top = 10**8, 10**5
low, high, gap = 1, 3, 1
shows = None
if kind == "random":
    low = rng.randint(0, 2)
    high = low + rng.randint(0, 3)
    gap = rng.randint(0, 3)
    shows = [(rng.randint(0, 9), rng.randint(1, 9)) for _ in range(n)]
elif kind == "same":
    low, high, gap = 0, 0, rng.randint(0, 2)
    shows = [(5, rng.randint(1, 9)) for _ in range(n)]
elif kind == "norest":
    low, high, gap = 0, 4, 0
    shows = [(rng.randint(0, 8), rng.randint(1, 9)) for _ in range(n)]
elif kind == "longrest":
    low, high, gap = 0, 9, rng.choice([n, max(0, n - 1), max(0, n - 2)])
    shows = [(rng.randint(0, 9), rng.randint(1, 9)) for _ in range(n)]
elif kind == "rising":
    low, high, gap = 1, 2, rng.randint(0, 2)
    shows = [(i, rng.randint(1, 5)) for i in range(n)]
elif kind == "falling":
    low, high, gap = 1, 5, 0
    shows = [(n - i, rng.randint(1, top)) for i in range(n)]
elif kind == "wide":
    low, high, gap = rng.randint(0, 10**6), big, rng.randint(0, 5)
    shows = [(rng.randint(0, big), rng.randint(1, top)) for _ in range(n)]
elif kind == "chain":
    low, high, gap = 1, 1, 0
    shows = [(i, top) for i in range(n)]
elif kind == "bigrest":
    low, high, gap = 0, big, n // 3
    shows = [(rng.randint(0, big), rng.randint(1, top)) for _ in range(n)]
elif kind == "narrow":
    low, high, gap = 7, 7, 2
    shows = [(7 * rng.randint(0, 40), rng.randint(1, top)) for _ in range(n)]
else:
    low, high, gap = 0, big, 0
    shows = [(i * 1000, top) for i in range(n)]
print(len(shows), low, high, gap)
for x, y in shows:
    print(x, y)
