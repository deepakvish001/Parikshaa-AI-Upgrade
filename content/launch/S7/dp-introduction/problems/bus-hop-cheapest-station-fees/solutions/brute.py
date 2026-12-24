import sys


def walk(fee, i):
    if i == len(fee) - 1:
        return fee[i]
    best = walk(fee, i + 1)
    if i + 2 < len(fee):
        best = min(best, walk(fee, i + 2))
    return fee[i] + best


data = [int(x) for x in sys.stdin.read().split()]
print(walk(data[1:], 0))
