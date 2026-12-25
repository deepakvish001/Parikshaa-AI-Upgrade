import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
n = max(2, n)
hop = rng.randint(1, n - 1)
pay, t = arr(n, 0, 20), arr(n, 1, 10)
if kind == "one_hop":
    hop = 1
elif kind == "any":
    hop = n - 1
elif kind == "short":
    hop = min(n - 1, rng.randint(2, 3))
elif kind == "zero":
    pay = [0] * n
elif kind == "same":
    pay, t = [6] * n, [4] * n
elif kind == "bad_end":
    pay[-1], t[-1] = 0, 10
    hop = min(n - 1, 3)
elif kind == "rich_small":
    pay = [rng.choice([2, 20]) for _ in range(n)]
    t = [1 if p == 2 else 9 for p in pay]
    hop = min(n - 1, rng.randint(2, 4))
elif kind == "big":
    pay, t = arr(n, 0, 10000), arr(n, 1, 10000)
    hop = rng.randint(1, n - 1)
elif kind == "wide":
    pay, t = arr(n, 0, 10000), arr(n, 1, 10000)
    hop = n // 2
elif kind == "narrow":
    pay, t = arr(n, 0, 10000), arr(n, 1, 10000)
    hop = 2
elif kind == "rising":
    pay = [i * 10000 // n for i in range(n)]
    t = [1 + rng.randint(0, 3) for _ in range(n)]
    hop = n // 3
elif kind == "huge":
    pay, t = [10000] * n, [1] * n
    hop = n // 2
elif kind == "tiny":
    pay, t = [rng.randint(0, 1) for _ in range(n)], [10000] * n
    hop = n // 2
elif kind == "far_end":
    pay, t = arr(n, 9000, 10000), arr(n, 1, 3)
    pay[0], pay[-1], t[0], t[-1] = 0, 0, 10000, 10000
    hop = n // 2
print(n, hop)
print(*pay)
print(*t)
