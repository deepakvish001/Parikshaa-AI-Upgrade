import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = 10**9
if kind == "small":
    price, fee = arr(n, 1, 20), arr(n - 1, 0, 4)
elif kind == "flat":
    price, fee = [7] * n, [0] * (n - 1)
elif kind == "zerofee":
    price, fee = arr(n, 1, 3), [0] * (n - 1)
elif kind == "zigzag":
    price = [50 + i // 2 + (40 if i % 7 == 3 else 0) for i in range(n)]
    fee = arr(n - 1, 0, 1)
elif kind == "rising":
    price = [big - 10**4 * (n - i) for i in range(n)]
    fee = arr(n - 1, 0, 10**5)
elif kind == "far":
    price = [1] * (n - 1) + [big]
    fee = arr(n - 1, 0, 10**4)
elif kind == "falling":
    price, fee = [big - i * 1000 for i in range(n)], arr(n - 1, 0, 100)
elif kind == "dear":
    price, fee = arr(n, 1, big), arr(n - 1, 9 * 10**4, 10**5)
else:
    price, fee = arr(n, 1, big), arr(n - 1, 0, 10**5)
fee.sort()
print(n)
print(*price)
if n > 1:
    print(*fee)
