import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    lo = data[1:n + 1]
    hi = data[n + 1:2 * n + 1]
    g = data[2 * n + 1:] + [0]
    best = {0: 0}
    for i in range(n):
        nxt = {}
        for x, cost in best.items():
            for t in range(lo[i], hi[i] + 1):
                value = cost + g[i] * abs(x + t)
                if x + t not in nxt or value < nxt[x + t]:
                    nxt[x + t] = value
        best = nxt
    print(best.get(0, -1))


main()
