import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k, s, E = data[:5]
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v = data[5 + 2 * i], data[6 + 2 * i]
        near[u].append(v)
        near[v].append(u)
    calls = data[5 + 2 * m:]
    here = {s}
    at = 0
    for t in range(E + 1):
        while at + 1 < k and calls[2 * at + 2] <= t:
            at += 1
        if calls[2 * at + 1] in here:
            print(t)
            return
        here = {w for v in here for w in near[v]}
    print(-1)


main()
