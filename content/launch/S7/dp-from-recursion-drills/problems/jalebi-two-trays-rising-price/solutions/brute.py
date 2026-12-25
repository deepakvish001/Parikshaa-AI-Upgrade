import sys


def best(a, b, i, j):
    if i == len(a) and j == len(b):
        return 0
    t = i + j + 1
    options = []
    if i < len(a):
        options.append(t * a[i] + best(a, b, i + 1, j))
    if j < len(b):
        options.append(t * b[j] + best(a, b, i, j + 1))
    return max(options)


data = list(map(int, sys.stdin.read().split()))
n = data[0]
print(best(data[2:2 + n], data[2 + n:], 0, 0))
