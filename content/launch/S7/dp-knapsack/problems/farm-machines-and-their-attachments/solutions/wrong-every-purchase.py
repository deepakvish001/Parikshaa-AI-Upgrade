import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, B = data[0], data[1], data[2]
    goods = [(0, data[3 + 2 * j], data[4 + 2 * j]) for j in range(n)]
    goods += [tuple(data[3 + 2 * n + 3 * k: 6 + 2 * n + 3 * k]) for k in range(m)]

    def go(i, left, bought):
        if i == len(goods):
            return 0
        own, c, g = goods[i]
        best = go(i + 1, left, bought)
        if c <= left and (own == 0 or own in bought):
            extra = bought | {i + 1} if own == 0 else bought
            best = max(best, g + go(i + 1, left - c, extra))
        return best

    print(go(0, B, frozenset()))


main()
