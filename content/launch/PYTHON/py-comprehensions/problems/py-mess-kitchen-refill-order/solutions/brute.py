import sys

data = sys.stdin.read().split()
n = int(data[0])
for t in (int(data[1]), int(data[2])):
    order = []
    for i in range(n):
        left = int(data[4 + 2 * i])
        if left < t:
            order.append((data[3 + 2 * i], t - left))
    print(len(order))
    for item, amount in order:
        print(item, amount)
