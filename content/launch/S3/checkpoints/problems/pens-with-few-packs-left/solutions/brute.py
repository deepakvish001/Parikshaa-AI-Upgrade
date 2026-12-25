import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for i in range(data[0]):
        n, a, m, b, s = data[1 + 5 * i: 6 + 5 * i]
        best = None
        packs = 0
        while packs <= s:
            cost = packs * b + max(0, n - packs * m) * a
            if best is None or cost < best:
                best = cost
            if packs * m >= n:
                break
            packs += 1
        print(best)


main()
