import sys


sys.setrecursionlimit(10000)
data = [int(x) for x in sys.stdin.read().split()]
n = data[0]
order = []


def walk(h):
    if h:
        order.append(h)
        walk(data[2 * h - 1])
        walk(data[2 * h])


walk(1)
after = dict(zip(order, order[1:] + [0]))
print(*[after[h] for h in range(1, n + 1)])
