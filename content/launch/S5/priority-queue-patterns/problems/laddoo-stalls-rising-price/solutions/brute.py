import sys

# Brute force: for every laddoo, look at every stall's current price and buy the cheapest.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
price = [int(x) for x in data[2:2 + n]]
d = [int(x) for x in data[2 + n:2 + 2 * n]]
total = 0
for _ in range(k):
    best = min(range(n), key=lambda i: price[i])
    total += price[best]
    price[best] += d[best]
print(total)
