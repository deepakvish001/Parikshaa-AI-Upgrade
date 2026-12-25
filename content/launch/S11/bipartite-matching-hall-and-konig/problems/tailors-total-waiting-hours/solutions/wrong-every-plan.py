import sys


def main():
    sys.setrecursionlimit(10000)
    d = list(map(int, sys.stdin.read().split()))
    n, m = d[0], d[1]
    at = 2
    can = []
    for _ in range(n):
        t = d[at]
        can.append(d[at + 1 : at + 1 + t])
        at += 1 + t
    load = [0] * (m + 1)
    best = [(10**9, 10**9)]

    def go(i, total, last):
        if (total, last) >= best[0]:
            return
        if i == n:
            best[0] = (total, last)
            return
        for u in can[i]:
            load[u] += 1
            go(i + 1, total + load[u], max(last, load[u]))
            load[u] -= 1

    go(0, 0, 0)
    print(*best[0])


main()
