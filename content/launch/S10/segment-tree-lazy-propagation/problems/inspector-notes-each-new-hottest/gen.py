import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 3 if kind == "tiny" else 10**6
if kind in ("rise", "wide"):
    temp = [-10**6 + 60 * i for i in range(n)]
elif kind == "fall":
    temp = [10**6 - 60 * i for i in range(n)]
elif kind == "same":
    temp = [rng.randint(0, 1) for _ in range(n)]
else:
    temp = [rng.randint(-top, top) for _ in range(n)]
print(n, q)
print(*temp)
for i in range(q):
    l = rng.randint(1, n)
    r = rng.randint(1, n)
    l, r = min(l, r), max(l, r)
    if kind in ("wide", "rise", "fall"):
        l = rng.randint(1, max(1, n // 50))
        r = max(l, n - rng.randint(0, n // 50))
    if i < q - 1 and rng.random() < 0.5:
        if kind == "same":
            x = rng.randint(-1, 1)
        elif kind in ("rise", "fall"):
            x = rng.randint(-100, 100)
        else:
            x = rng.randint(-top, top)
        print(1, l, r, x)
    else:
        print(2, l, r)
