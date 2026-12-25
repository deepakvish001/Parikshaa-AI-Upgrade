import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
top = 12 if n <= 100 else 10**6
if kind == "weak":
    a = arr(n, 1, 3)
elif kind == "strong":
    a = arr(n, top - top // 20, top)
elif kind == "equal":
    a = [6] * n
else:
    a = arr(n, 1, top)
print(n, q)
print(*a)
for i in range(q):
    t = rng.choice({"weak": [1, 1, 3, 3, 3, 4, 2], "strong": [1, 4, 4, 2], "full": [1, 4], "equal": [1, 1, 3, 4, 2]}.get(kind, [1, 1, 2, 3, 4, 4]))
    if i == q - 1:
        t = 4
    reach = min(100000, n + i // 3 if kind != "weak" else n)
    l, r = rng.randint(1, reach), rng.randint(1, reach)
    l, r = min(l, r), max(l, r)
    if kind in ("full", "strong") and t in (1, 4):
        l, r = rng.randint(1, 3), 100000 - rng.randint(0, 3)
    if i == q - 1:
        l, r = 1, 100000
    if t == 1:
        if kind in ("full", "strong"):
            x = 1
        elif kind == "equal":
            x = rng.choice([1, 2, 3, 6])
        else:
            x = rng.randint(1, max(1, top // 3))
        print(1, l, r, x)
    elif t == 2:
        print(2, l, r, rng.choice([0, 100000, rng.randint(0, reach)]))
    elif t == 3:
        print(3, rng.choice([0, 100000, rng.randint(0, reach)]), rng.randint(1, 6 if kind == "equal" else top))
    else:
        print(4, l, r)
