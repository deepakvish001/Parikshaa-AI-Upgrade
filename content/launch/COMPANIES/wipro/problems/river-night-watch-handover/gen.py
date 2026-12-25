import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
men = []
L, h = 1000000, 0
if kind == "small":
    L = rng.randint(5, 20)
    h = rng.randint(0, 3)
    men = [(0, rng.randint(1, L))]
    for _ in range(n - 1):
        a = rng.randint(0, L - 1)
        men.append((a, rng.randint(a + 1, min(L + 3, a + 9))))
elif kind == "nohandover":
    L = rng.randint(8, 25)
    men = [(0, rng.randint(2, 6))]
    for _ in range(n - 1):
        a = rng.randint(0, L - 1)
        men.append((a, a + rng.randint(1, 8)))
elif kind == "exact":
    h = rng.randint(1, 3)
    at = 0
    for i in range(n):
        leave = at + h + rng.randint(1, 4)
        men.append((at, leave))
        at = leave - h
    L = men[-1][1]
elif kind == "gap":
    h = 2
    at = 0
    cut = rng.randrange(1, n)
    for i in range(n):
        leave = at + 6
        men.append((at, leave))
        at = leave - h + (1 if i + 1 == cut else 0)
    L = men[-1][1]
elif kind == "nostart":
    L = 30
    men = [(rng.randint(1, 20), rng.randint(21, 30)) for _ in range(n)]
elif kind == "longh":
    L = rng.randint(15, 30)
    h = rng.randint(6, 12)
    men = [(0, rng.randint(1, L))]
    for _ in range(n - 1):
        a = rng.randint(0, L - 1)
        men.append((a, a + rng.randint(1, 16)))
elif kind == "random":
    h = rng.randint(0, 40)
    men = [(0, rng.randint(1, 500))]
    for _ in range(n - 1):
        a = rng.randint(0, L - 1)
        men.append((a, min(L, a + rng.randint(1, 600))))
    men.append((L - 500, L))
    men = men[:n]
elif kind == "chain":
    h = 3
    for i in range(n):
        men.append((16 * i, 16 * i + 16 + h))
    L = 16 * n
elif kind == "tight":
    h = 3
    men = [(i, i + 4) for i in range(n)]
    L = n
elif kind == "broken":
    h = 3
    for i in range(n):
        a = 16 * i + (1 if i == n - 5 else 0)
        men.append((a, 16 * i + 16 + h))
    L = 16 * n
rng.shuffle(men)
print(len(men), L, h)
for man in men:
    print(*man)
