import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind, k = A[1], A[2], A[3]
top = 10 ** 9
if kind == "small":
    p = arr(n, 1, 20)
    fee = rng.randint(0, 40)
elif kind == "two":
    p = [rng.choice([3, 9]) for _ in range(n)]
    fee = rng.choice([0, 1, 35, 36, 37, 72])
elif kind == "bigfee":
    p = arr(n, 1, 15)
    fee = rng.randint(100, 400)
elif kind == "free":
    p = arr(n, 1, 30)
    fee = 0
elif kind == "clusters":
    p = [rng.choice([10, 50, 90]) + rng.randint(0, 3) for _ in range(n)]
    fee = rng.randint(5, 2000)
elif kind == "wide":
    p = arr(n, 1, top)
    fee = rng.randint(0, 10 ** 12)
elif kind == "huge":
    p = [rng.choice([1, top]) - 0 for _ in range(n)]
    p = [v + rng.randint(0, 3) if v == 1 else v - rng.randint(0, 3) for v in p]
    fee = 10 ** 12 - rng.randint(0, 9)
elif kind == "ends":
    p = [1] + [top - rng.randint(0, 100) for _ in range(n - 1)]
    fee = 10 ** 12
    rng.shuffle(p)
elif kind == "equal":
    p = [rng.randint(1, top)] * n
    fee = 10 ** 12 - 7
else:
    p = [1 + i * (top - 1) // max(1, n - 1) - (i % 3 if i else 0) for i in range(n)]
    p = [max(1, v) for v in p]
    fee = rng.choice([10 ** 11, 10 ** 12])
    rng.shuffle(p)
print(n, min(k, n), fee)
print(*p)
