import sys

# Wrong: finds the stall with the cheapest first laddoo and buys all k there,
# never noticing that its price keeps rising while other stalls stay cheaper.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
d = [int(x) for x in data[2 + n:2 + 2 * n]]
best = min(range(n), key=lambda i: a[i])
total = 0
price = a[best]
for _ in range(k):
    total += price
    price += d[best]
print(total)
