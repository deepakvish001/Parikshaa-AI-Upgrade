import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    offers = []
    for i in range(m):
        u, v, w = data[n + 1 + 3 * i:n + 4 + 3 * i]
        used = 0
        while True:
            used |= 1 << u
            if u == v:
                break
            u = parent[u]
        offers.append((used, w))

    def go(at, busy):
        if at == m:
            return 0
        best = go(at + 1, busy)
        used, w = offers[at]
        if not used & busy:
            best = max(best, w + go(at + 1, busy | used))
        return best

    print(go(0, 0))


main()
