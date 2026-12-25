import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
if kind in ("double", "nines", "grow"):
    cap = 10**14 if kind != "grow" else 10**12
elif kind == "small":
    cap = n + rng.randint(0, 3)
elif kind == "mid":
    cap = n * rng.randint(2, 4)
elif kind == "slow":
    cap = 300000
else:
    cap = rng.choice([n, n * 2 + 1, n * 5, 10**14]) if n > 100 else rng.randint(n, n * 3 + 3)
a = [9] * n if kind == "nines" else arr(n, 0, 9)
print(n, q, cap)
print(*a)
m = n
for i in range(q):
    t = rng.choice([1, 1, 2]) if i > 0 else 1
    if i == q - 1:
        t = 2
    l, r = rng.randint(1, m), rng.randint(1, m)
    l, r = min(l, r), max(l, r)
    if kind in ("double", "nines") and t == 1:
        l, r = rng.randint(1, min(m, 3)), m - rng.randint(0, min(m - 1, 2))
        l = min(l, r)
    if kind == "slow":
        if t == 1 and m < cap:
            l, r = 1, m
        elif t == 2:
            l, r = rng.randint(1, min(m, 5)), m
    if i == q - 1:
        l, r = 1, m
    if t == 1:
        print(1, l, r, rng.choice([0, m, rng.randint(0, m), rng.randint(l - 1, r)]))
        m = min(cap, m + r - l + 1)
    else:
        print(2, l, r)
