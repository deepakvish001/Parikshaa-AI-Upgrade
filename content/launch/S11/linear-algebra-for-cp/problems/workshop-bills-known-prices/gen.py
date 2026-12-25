import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
P = 10007
price = arr(n, 0, P - 1)
print(n, m)
seen = []
for k in range(m):
    q = [0] * n
    if kind == "small":
        q = arr(n, 0, 2)
    elif kind == "sparse":
        for i in rng.sample(range(n), rng.randint(1, min(3, n))):
            q[i] = rng.randint(1, 5)
    elif kind == "chain":
        i = k % n
        q[i] = 1
        if i + 1 < n:
            q[i + 1] = 1
    elif kind == "dense":
        q = arr(n, 0, P - 1)
    elif kind == "late":
        if k < n - 1:
            q = arr(n, 1, P - 1)
        else:
            q = arr(n, 0, P - 1)
    elif kind == "repeat":
        if seen and rng.random() < 0.6:
            a, b = rng.choice(seen), rng.choice(seen)
            f = rng.randint(1, 4)
            q = [(x + f * y) % P for x, y in zip(a, b)]
        else:
            q = arr(n, 0, 3)
    total = sum(x * y for x, y in zip(q, price)) % P
    wrong = rng.random() < (0.03 if kind in ("dense", "late", "chain") else 0.2)
    if wrong:
        total = (total + rng.randint(1, P - 1)) % P
    seen.append(q)
    print(*q, total)
