import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
a = []
if kind == "random":
    a = [rng.randint(1, max(1, n // 2)) for _ in range(n)]
elif kind == "narrow":
    a = [rng.randint(1, 5) for _ in range(n)]
elif kind == "equal":
    a = [4] * n
elif kind == "distinct":
    a = list(range(1, n + 1))
elif kind == "layers":
    k = n // 3
    a = [1] * k + [2] * k + [3] * (n - 2 * k)
elif kind == "layers_bad":
    k = n // 3
    a = [1] * (k + 1) + [2] * k + [3] * (n - 2 * k - 1)
else:
    hi = 8 if n <= 20 else (n if kind != "long" else 190000)
    lo = 3
    top = 12 if kind == "long" else 7
    while len(a) + lo <= n:
        length = rng.randint(lo, min(top, n - len(a)))
        start = rng.randint(1, hi)
        a += list(range(start, start + length))
    while len(a) < n:
        a.append(max(a) + 1 if a else 1)
    if kind in ("broken", "long") and rng.random() < (0.9 if kind == "broken" else 0.0):
        i = rng.randrange(n)
        a[i] = max(1, a[i] + rng.choice([-1, 1]))
a.sort()
print(n)
print(*a)
