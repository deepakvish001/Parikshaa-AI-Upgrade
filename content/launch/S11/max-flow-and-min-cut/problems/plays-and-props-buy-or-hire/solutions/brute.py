import sys


data = list(map(int, sys.stdin.read().split()))
n, m, k = data[:3]
fee = data[3:3 + n]
price = data[3 + n:3 + n + m]
rest = data[3 + n + m:]
needs = [rest[3 * t:3 * t + 3] for t in range(k)]
best = 0
for mask in range(1 << n):
    profit = sum(fee[i] for i in range(n) if mask >> i & 1)
    hire = [0] * m
    for i, j, h in needs:
        if mask >> (i - 1) & 1:
            hire[j - 1] += h
    profit -= sum(min(price[j], hire[j]) for j in range(m))
    best = max(best, profit)
print(best)
