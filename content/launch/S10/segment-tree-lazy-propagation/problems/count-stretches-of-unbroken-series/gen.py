import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
base = rng.randint(1, 1000)
if kind == "random":
    a = arr(n, 1, max(2, n // 2) if n <= 40 else 10**9)
elif kind == "few":
    a = arr(n, 1, 3)
elif kind == "some":
    a = arr(n, base, base + max(3, n // 100))
elif kind == "perm":
    a = perm(n)
elif kind == "equal":
    a = [10**9] * n
elif kind == "up":
    a = [base + i for i in range(n)]
elif kind == "down":
    a = [base + n - i for i in range(n)]
elif kind == "gaps":
    a = [2 * rng.randint(1, max(2, n // 4)) for _ in range(n)]
elif kind == "pairs":
    a = [base + i // 2 for i in range(n)]
elif kind == "spread":
    a = [base + n + (i // 2 if i % 2 else -(i // 2)) for i in range(n)]
elif kind == "far":
    a = [rng.choice((1, 10**9, 10**9 - 1)) for _ in range(n)]
else:
    x = base + n
    a = []
    for i in range(n):
        x += rng.choice((-1, 0, 1))
        if kind == "spikes" and rng.random() < 0.02:
            a.append(x + 5 * n)
        else:
            a.append(x)
print(n)
print(*a)
