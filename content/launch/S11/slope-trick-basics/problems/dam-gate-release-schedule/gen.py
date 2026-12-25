import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
small = n <= 10
V = 6 if small else 10**4
W = 6 if small else 10**4
s = rng.randint(0, V)
r = arr(n, 0, V)
d = arr(n, 0, V)
c = arr(n, 0, 2 * V)
p = arr(n, 0, W)
q = arr(n, 0, W)
if kind == "equal":
    r, d, c, p, q = ([rng.randint(0, V)] * n for _ in range(5))
elif kind == "zero_cap":
    c = [rng.choice([0, 0, V]) for _ in range(n)]
elif kind == "free_spill":
    p = [0 if rng.random() < 0.6 else v for v in p]
elif kind == "free_short":
    q = [0 if rng.random() < 0.6 else v for v in q]
elif kind == "full_start":
    s = 2 * V
    r = [0] * n
elif kind == "dry":
    s = 0
    d = [V] * n
    r = [rng.randint(0, V // 3) for _ in range(n)]
elif kind == "wet":
    r = [V] * n
    d = [rng.randint(0, V // 4) for _ in range(n)]
elif kind == "save":
    d = [0 if i < n // 2 else V for i in range(n)]
    c = [2 * V] * n
    q = [1 if i < n // 2 else W for i in range(n)]
    p = [1] * n
elif kind == "flood_later":
    d = [V // 2] * n
    r = [V if i >= n // 2 else 0 for i in range(n)]
    c = [V] * n
    p = [1 if i < n // 2 else W for i in range(n)]
elif kind == "huge":
    s = 10**9
    r = [10**4] * n
    d = [0] * n
    c = [10**9] * n
    p = [10**4] * n
    c[-1] = 0
elif kind == "pile":
    r = [10**4] * n
    d = [rng.randint(5000, 10**4) for _ in range(n)]
    c = [10**9] * n
    p = [10**4] * n
    q = [rng.randint(1, 10**4) for _ in range(n)]
elif kind == "ladder":
    r = [10**4] * n
    d = [5000] * n
    c = [10**9] * n
    p = [10**4] * n
    q = [i % 10**4 + 1 for i in range(n)]
elif kind == "squeeze":
    r = [10**4] * n
    d = [10**4] * n
    c = [10**9 if i % 1000 else 0 for i in range(n)]
    p = [10**4] * n
    q = [10**4 - i % 10**4 for i in range(n)]
print(n, s)
for row in (r, d, c, p, q):
    print(*row)
