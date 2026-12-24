import sys


def walk(ripe, i):
    if i >= len(ripe):
        return 0
    return max(walk(ripe, i + 1), ripe[i] + walk(ripe, i + 2))


data = [int(x) for x in sys.stdin.read().split()]
print(walk(data[1:], 0))
