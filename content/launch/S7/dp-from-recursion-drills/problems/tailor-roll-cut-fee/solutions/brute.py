import sys


def best(x, k, f, price):
    options = []
    for size in range(1, min(k, x) + 1):
        if size == x:
            options.append(price[size - 1])
        else:
            options.append(price[size - 1] - f + best(x - size, k, f, price))
    return max(options)


sys.setrecursionlimit(5000)
data = list(map(int, sys.stdin.read().split()))
n, k, f = data[0], data[1], data[2]
print(best(n, k, f, data[3:]))
