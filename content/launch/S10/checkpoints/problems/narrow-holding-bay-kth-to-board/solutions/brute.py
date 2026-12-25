import sys


def main():
    n, x, k = map(int, sys.stdin.read().split())
    seen = []

    def go(nxt, inside, order):
        if len(order) == n:
            seen.append(order)
            return
        if nxt <= n:
            go(nxt + 1, inside + [nxt], order)
        if inside:
            go(nxt, inside[:-1], order + [inside[-1]])

    go(1, [], [])
    print(sum(1 for o in seen if o[k - 1] == x) % 1000000007)


main()
