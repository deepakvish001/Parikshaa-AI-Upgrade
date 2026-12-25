import sys


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    R, C, K, T, P = data[:5]
    gain = [[0] + data[5 + i * K : 5 + i * K + K] for i in range(R * C)]
    depth = [g.index(max(g)) for g in gain]

    def beside(i):
        r, c = divmod(i, C)
        return [j for ok, j in ((r > 0, i - C), (r + 1 < R, i + C), (c > 0, i - 1), (c + 1 < C, i + 1)) if ok]

    def here(i, d):
        return gain[i][d] - sum(P * max(0, d + depth[j] - T) for j in beside(i))

    moved = True
    while moved:
        moved = False
        for i in range(R * C):
            d = max(range(K + 1), key=lambda d: here(i, d))
            if here(i, d) > here(i, depth[i]):
                depth[i] = d
                moved = True
    coins = 0
    for i in range(R * C):
        coins += gain[i][depth[i]]
        coins -= sum(P * max(0, depth[i] + depth[j] - T) for j in beside(i) if j < i)
    print(coins)


main()
