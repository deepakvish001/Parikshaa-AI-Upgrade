import sys


data = list(map(int, sys.stdin.read().split()))
n, cap, gain = data[0], data[1], data[2:]


def best(i, energy):
    if i == n:
        return 0
    result = best(i + 1, min(cap, energy + 2))
    if energy > 0:
        result = max(result, gain[i] + best(i + 1, energy - 1))
    return result


sys.setrecursionlimit(200000)
print(best(0, cap))
