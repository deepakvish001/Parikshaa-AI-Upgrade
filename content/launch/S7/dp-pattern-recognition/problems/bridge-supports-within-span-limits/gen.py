import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed top maxprice [kind]. kind: ties (all prices equal or zero: fewest spans),
# huge (prices near 1e9, short spans: totals pass 32 bits), rigid (low = high),
# narrow (high = low + 1, few reachable ends), trap (free supports that lead to a dead end),
# long (low near n/3, wide window).
top, price = A[1], A[2]
if len(A) > 3:
    kind = A[3]
    n = top
    cost = [rng.randint(0, price) for _ in range(n - 1)]
    if kind == "ties":
        low, high = 2, 1000
        cost = [price] * (n - 1)
    elif kind == "huge":
        low, high = 1, 3
        cost = [rng.randint(price - 1000, price) for _ in range(n - 1)]
    elif kind == "rigid":
        low = high = rng.choice([2, 5, 8])
        n -= n % low
        cost = cost[:n - 1]
    elif kind == "narrow":
        low, high = 447, 448
    elif kind == "trap":
        low, high = 700, 1000
        cost = [0 if i % 999 < 3 else rng.randint(price // 2, price) for i in range(1, n)]
    else:
        low, high = n // 3 - rng.randint(0, 9), n // 2
    print(n, low, high)
    print(*cost)
    sys.exit()
n = rng.randint(max(1, top // 2), top)
if A[0] >= 40:
    n = top
low = rng.randint(1, max(1, n // 3))
high = rng.randint(low, n)
if A[0] == 42:
    low, high = 2, 7
if A[0] >= 50:
    low, high = 1, n // 2
print(n, low, high)
if n > 1:
    print(*[rng.randint(0, price) for _ in range(n - 1)])
