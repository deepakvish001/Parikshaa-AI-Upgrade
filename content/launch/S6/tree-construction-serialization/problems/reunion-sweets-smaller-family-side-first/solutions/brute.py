import sys


sys.setrecursionlimit(10000)
data = [int(x) for x in sys.stdin.read().split()]


def queue(p):
    if not p:
        return []
    a = queue(data[2 * p - 1])
    b = queue(data[2 * p])
    if len(b) < len(a):
        a, b = b, a
    return [p] + a + b


print(*queue(1))
