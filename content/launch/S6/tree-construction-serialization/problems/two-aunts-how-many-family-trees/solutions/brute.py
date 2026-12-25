import sys


data = [int(x) for x in sys.stdin.read().split()]
n = data[0]
first = data[1 : n + 1]
last = data[n + 1 :]


def build(start, size):
    if size == 0:
        yield []
        return
    for k in range(size):
        for a in build(start + 1, k):
            for b in build(start + 1 + k, size - 1 - k):
                yield a + b + [first[start]]


print(sum(1 for order in build(0, n) if order == last) % 1000000007)
