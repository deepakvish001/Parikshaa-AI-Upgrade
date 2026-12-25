import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
budget = 2000000
if kind == "random":
    top = 9 if n <= 20 else min(39, budget // n)
    w = [rng.randint(1, top) for _ in range(n)]
elif kind == "equal":
    w = [rng.randint(1, 9) if n <= 20 else budget // n] * n
elif kind == "two":
    p, q = rng.randint(1, 5), rng.randint(6, 12)
    w = [rng.choice([p, q]) for _ in range(n)]
elif kind == "giant":
    rest = [rng.randint(1, 5) for _ in range(n - 1)]
    w = rest + [min(budget - sum(rest), sum(rest) + n + 10)]
    rng.shuffle(w)
elif kind == "distinct":
    w = list(range(1, n + 1))
    rng.shuffle(w)
elif kind == "wide":
    w = [rng.randint(1, 2 * budget // n - 1) for _ in range(n)]
    while sum(w) > budget:
        w[w.index(max(w))] //= 2
else:
    big = budget // (2 * n)
    w = [rng.choice([1, 2, big, big + 1]) for _ in range(n)]
    while sum(w) > budget:
        w[w.index(max(w))] = 1
print(n)
print(*w)
