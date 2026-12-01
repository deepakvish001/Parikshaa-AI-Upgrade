import sys

# Brute force: count the orders the way people do, 1, 2, 3, ..., and add an order when its number is even.
data = sys.stdin.read().split()
n = int(data[0])
orders = [int(x) for x in data[1:1 + n]]
total = 0
for pos in range(1, n + 1):
    if pos % 2 == 0:
        total += orders[pos - 1]
print(total)
