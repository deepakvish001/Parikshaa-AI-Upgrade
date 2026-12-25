import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
p = perm(n)
games = [[p[i], p[i + 1]] for i in range(0, n, 2)]
if kind == "rows":
    games = [[i, i + 1] for i in range(1, n, 2)]
elif kind == "swapped":
    games = [[i + 1, i] for i in range(1, n, 2)]
elif kind == "halves":
    games = [[i, i + n // 2] for i in range(1, n // 2 + 1)]
elif kind == "mirror":
    games = [[i, n + 1 - i] if i % 2 else [n + 1 - i, i] for i in range(1, n // 2 + 1)]
print(n)
for g in games:
    print(*g)
