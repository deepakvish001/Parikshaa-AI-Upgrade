import sys


def walk(h, k, i):
    if i == len(h) - 1:
        return 0
    return min(abs(h[i] - h[j]) + walk(h, k, j) for j in range(i + 1, min(len(h), i + k + 1)))


data = [int(x) for x in sys.stdin.read().split()]
print(walk(data[2:], data[1], 0))
