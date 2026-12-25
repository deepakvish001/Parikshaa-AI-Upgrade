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
V = 10**9
order = perm(n)
pairs = []
if kind == "free":
    cap = arr(7, 1, 12)
    hours = arr(n, 1, max(cap))
elif kind == "dag":
    cap = arr(7, 0, 10)
    cap[rng.randrange(7)] = rng.randint(5, 10)
    hours = arr(n, 1, max(cap))
    pairs = [(order[i], order[j]) for i in range(n) for j in range(i + 1, n) if rng.random() < 0.25]
elif kind == "one":
    cap = [0] * 7
    cap[rng.randrange(7)] = rng.randint(6, 12)
    hours = arr(n, 1, max(cap))
    pairs = [(order[i], order[i + 1]) for i in range(n - 1) if rng.random() < 0.3]
elif kind == "chain":
    cap = arr(7, 0, 9)
    cap[rng.randrange(7)] = 9
    hours = arr(n, 1, 9)
    pairs = [(order[i], order[i + 1]) for i in range(n - 1)]
elif kind == "tight":
    cap = [10, 10, 10, 10, 10, 10, 10]
    hours = arr(n, 2, 6)
elif kind == "mix":
    cap = [rng.choice([0, 3, 5, 11, 13]) for _ in range(7)]
    cap[rng.randrange(7)] = 13
    hours = arr(n, 2, 8)
    pairs = [(order[i], order[j]) for i in range(n) for j in range(i + 1, n) if rng.random() < 0.08]
elif kind == "huge":
    cap = arr(7, V - 10, V)
    hours = arr(n, V // 3, V // 2)
elif kind == "alone":
    cap = [0, 0, 0, 0, 0, 0, V]
    hours = [V] * n
elif kind == "dense":
    cap = arr(7, 20, 40)
    hours = arr(n, 3, 15)
    pairs = [(order[i], order[j]) for i in range(n) for j in range(i + 1, n)]
elif kind == "rise":
    cap = [2, 3, 5, 7, 11, 13, 17]
    hours = arr(n, 4, 17)
else:
    cap = arr(7, 0, 30)
    cap[rng.randrange(7)] = 30
    hours = arr(n, 5, 30)
    pairs = [(order[i], order[j]) for i in range(n) for j in range(i + 1, n) if rng.random() < 0.04]
rng.shuffle(pairs)
print(n, len(pairs))
print(*cap)
print(*hours)
for a, b in pairs:
    print(a, b)
