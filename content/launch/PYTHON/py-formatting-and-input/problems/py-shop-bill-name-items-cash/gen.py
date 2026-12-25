import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyz"
print(q)
left = 50000
for i in range(q):
    name = "".join(rng.choice(letters) for _ in range(rng.randint(1, 10)))
    if kind == "bare":
        k = 0
    elif kind == "one":
        k = 1
    elif kind == "full":
        k = 50000 // q
    else:
        k = rng.randint(0, 6)
    k = min(k, left)
    left -= k
    if kind == "same":
        v = rng.randint(1, 10000)
        prices = [v] * k
    elif kind == "full":
        prices = [rng.randint(9000, 10000) for _ in range(k)]
    else:
        prices = [rng.randint(1, rng.choice([9, 100, 10000])) for _ in range(k)]
    total = sum(prices)
    if kind == "exact":
        cash = total
    elif kind == "full":
        cash = 0
    elif kind == "rich":
        cash = 10**9
    else:
        cash = rng.randint(0, total + 500)
    print(name, *prices, cash)
