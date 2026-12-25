import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, t = data[0], data[1], data[2]
    colour = data[3:3 + n]
    best = [-1]

    def go(i, last, blocks, spent):
        if i == n:
            if blocks == t and (best[0] < 0 or spent < best[0]):
                best[0] = spent
            return
        for c in range(1, m + 1):
            if colour[i] and colour[i] != c:
                continue
            price = 0 if colour[i] else data[3 + n + i * m + c - 1]
            go(i + 1, c, blocks + (c != last), spent + price)

    go(0, 0, 0, 0)
    print(best[0])


main()
