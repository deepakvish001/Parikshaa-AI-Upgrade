import sys


def best(i, last, a, b):
    if i == len(a):
        return 0
    result = best(i + 1, 0, a, b)
    if last != 1:
        result = max(result, a[i] + best(i + 1, 1, a, b))
    if last != 2:
        result = max(result, b[i] + best(i + 1, 2, a, b))
    return result


data = list(map(int, sys.stdin.read().split()))
n = data[0]
print(best(0, 0, data[1:n + 1], data[n + 1:]))
