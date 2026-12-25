import sys

data = list(map(int, sys.stdin.read().split()))
m, a, b, q = data[:4]
period, x, y = 0, a, b
while True:
    x, y = y, (x + y) % m
    period += 1
    if x == a and y == b:
        break
for j in range(q):
    low, high, t = data[4 + 3 * j:7 + 3 * j]
    x, y, total = a, b, 0
    for i in range(period):
        if x == t:
            first = (low - 1 - i + period - 1) // period
            last = (high - 1 - i) // period
            total += last - first + 1
        x, y = y, (x + y) % m
    print(total)
