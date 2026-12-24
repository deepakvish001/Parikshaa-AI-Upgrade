import sys


sys.setrecursionlimit(10000)
data = [int(x) for x in sys.stdin.read().split()]
n = data[0]
out = []


def solve(a, b):
    if not a:
        return
    head = a[0]
    k = b.index(head)
    solve(a[1 : k + 1], b[:k])
    solve(a[k + 1 :], b[k + 1 :])
    out.append(head)


solve(data[1 : n + 1], data[n + 1 :])
print(*out)
