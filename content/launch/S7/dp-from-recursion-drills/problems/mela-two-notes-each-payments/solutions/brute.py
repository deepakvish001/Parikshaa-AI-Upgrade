import sys


def ways(values, i, left):
    if i == len(values):
        return 1 if left == 0 else 0
    return sum(ways(values, i + 1, left - k * values[i]) for k in range(3))


data = list(map(int, sys.stdin.read().split()))
print(ways(data[2:], 0, data[1]) % 1000000007)
