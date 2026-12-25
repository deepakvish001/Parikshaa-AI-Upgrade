import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, fees, prices, hires, kind = A[1], A[2], A[3], A[4], A[5], A[6], A[7]
pairs = [(i, j) for i in range(1, n + 1) for j in range(1, m + 1)]
rng.shuffle(pairs)
pairs = pairs[:k]
if kind == "shared":
    needs = [(i, j, rng.randint(1, hires)) for i, j in pairs]
    total = [0] * m
    for i, j, h in needs:
        total[j - 1] += h
    fee = [0] * n
    for i, j, h in needs:
        fee[i - 1] += h
    fee = [max(1, min(fees, f * 3 // 4 + rng.randint(-1, 1))) for f in fee]
    price = [max(1, min(prices, t // 2 + rng.randint(0, 1))) for t in total]
else:
    needs = [(i, j, rng.randint(1, hires)) for i, j in pairs]
    fee = [rng.randint(1, fees) for _ in range(n)]
    price = [rng.randint(1, prices) for _ in range(m)]
    if kind == "rich":
        fee = [fees] * n
    elif kind == "same":
        fee = [fees] * n
        price = [prices] * m
        needs = [(i, j, hires) for i, j in pairs]
print(n, m, len(needs))
print(*fee)
print(*price)
for t in needs:
    print(*t)
