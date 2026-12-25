import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
q = A[3]
if kind == "tiny":
    L = rng.randint(1, 5)
    pick = lambda: rng.randint(-4, 4)
elif kind == "swing":
    L = rng.randint(1, 20)
    pick = lambda: rng.choice([-L, L, -1, 1, 0])
elif kind == "wide":
    L = 10**9
    pick = lambda: rng.randint(-10**9, 10**9)
elif kind == "overflow":
    L = 10**9
    pick = lambda: rng.randint(9 * 10**8, 10**9)
elif kind == "drain":
    L = 10**9
    pick = lambda: -rng.randint(9 * 10**8, 10**9)
elif kind == "slow":
    L = 10**9
    top = 99 if n > 30000 else 1000  # short numbers keep the biggest inputs small
    pick = lambda: rng.randint(-top, top)
elif kind == "tight":
    L = 200
    pick = lambda: rng.randint(-99, 99)
else:
    L = rng.randint(5, 30)
    pick = lambda: rng.randint(-10, 10)
a = [pick() for _ in range(n)]
print(n, q, L)
print(*a)
for k in range(q):
    if rng.random() < (0.05 if n > 1000 else 0.3):
        v = pick()
        if kind == "overflow" and k % 3 == 0:
            v = -v
        print(1, rng.randint(1, n), v)
    else:
        if n > 1000:
            l = rng.randint(1, max(1, n // 20))
            r = rng.randint(n - n // 20, n)
        else:
            l = rng.randint(1, n)
            r = rng.randint(l, n)
        x = rng.choice([0, L, rng.randint(0, L)])
        print(2, l, r, x)
