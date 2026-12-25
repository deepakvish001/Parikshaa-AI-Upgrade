import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, q, kind = A[1], A[2], A[3]
top = 10**9
if kind == "tiny":
    a = [rng.randint(1, 5) for _ in range(n)]
elif kind == "equal":
    a = [rng.choice([top, 7])] * n
elif kind == "two":
    a = [rng.choice([1, 1, top]) for _ in range(n)]
elif kind == "wide":
    a = [rng.choice([rng.randint(1, top), rng.randint(1, 3), top - rng.randint(0, 3)]) for _ in range(n)]
elif kind == "sorted":
    a = sorted(rng.randint(1, top) for _ in range(n))
elif kind == "reversed":
    a = sorted((rng.randint(1, 3 * n) for _ in range(n)), reverse=True)
elif kind == "spikes":
    a = [500000000 + rng.randint(-20, 20) if rng.random() < 0.8 else rng.randint(1, top) for _ in range(n)]
elif kind == "distinct":
    a = perm(n)
else:
    a = [rng.randint(1, 30) for _ in range(n)]
print(n, q)
print(*a)
for _ in range(q):
    if n > 100 and kind != "short":
        l = rng.randint(1, max(1, n // 20))
        r = rng.randint(n - n // 20, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    print(l, r, rng.choice([0, 1, 1, 2, 3, 5, 10]))
