import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, money, top, kind = A[1], A[2], A[3], A[4]
if kind == "equal":
    bags = [rng.randint(1, top)] * n
elif kind == "two":
    x, y = rng.randint(1, top), rng.randint(1, top)
    bags = [rng.choice([x, y]) for _ in range(n)]
elif kind == "one_big":
    bags = [1] * n
    bags[rng.randrange(n)] = top
else:
    bags = arr(n, 1, top)
total = sum(bags)
if kind == "zero":
    money = 0
elif kind == "manyleft":
    money = max(0, money // total * total - 1)
elif kind == "exact":
    money = money // total * total
elif kind == "equal" and money >= total:
    money = money // total * total + n - 1
else:
    money = rng.randint(money // 2, money)
print(n, money)
print(*bags)
