import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, D, kind, top, price = A[1], A[2], A[3], A[4], A[5]
D = min(D, n)
a, u, p = arr(n, 0, top), arr(n, 0, top), arr(n, 1, price)
if kind == "rising":
    p.sort()
elif kind == "falling":
    p.sort(reverse=True)
elif kind == "same":
    p = [price] * n
elif kind == "waves":
    # a big cut every D + 1 days and small wishes on the days after it
    a = [top if i % (D + 1) == 0 else 0 for i in range(n)]
    u = arr(n, 0, max(1, 2 * top // (D + 1)))
elif kind == "tight":
    a = arr(n, 0, max(1, top // 2))
    u = [top] * n
elif kind == "chain":
    # a dear day takes what the cheaper day before it could use too: one exchange leads to the next
    a = [rng.randint(max(0, top - 1), top) for _ in range(n)]
    u = [rng.randint(max(0, top - 1), top) for _ in range(n)]
    p = [max(1, price - abs(n // 2 - i) * max(1, price // n)) for i in range(n)]
elif kind == "early":
    a = [top if i < n // 3 else 0 for i in range(n)]
elif kind == "full":
    a, u, p = [top] * n, [top] * n, [price] * n
elif kind == "sparse":
    a = [x if rng.random() < 0.3 else 0 for x in a]
    u = [x if rng.random() < 0.5 else 0 for x in u]
print(n, D)
print(*a)
print(*u)
print(*p)
