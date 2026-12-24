import sys


sys.setrecursionlimit(10000)
data = [int(x) for x in sys.stdin.read().split()]
n = data[0]
ends = [None] * (n + 1)


def solve(walking, repair):
    if not walking:
        return
    head = repair[-1]
    k = walking.index(head)
    ends[head] = (walking[0], walking[-1])
    solve(walking[:k], repair[:k])
    solve(walking[k + 1 :], repair[k:-1])


solve(data[1 : n + 1], data[n + 1 :])
for a, b in ends[1:]:
    print(a, b)
