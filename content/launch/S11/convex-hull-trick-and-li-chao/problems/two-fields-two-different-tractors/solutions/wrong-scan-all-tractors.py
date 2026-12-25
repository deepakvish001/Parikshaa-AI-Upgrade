import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    cards = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    at = 2 + 2 * n

    def two(h):
        first = other = 10 ** 30
        who = -1
        for i, (f, r) in enumerate(cards):
            v = f + r * h
            if v < first:
                first, other, who = v, first, i
            elif v < other:
                other = v
        return first, who, other

    for k in range(q):
        a, b = int(data[at + 2 * k]), int(data[at + 2 * k + 1])
        x, i, x2 = two(a)
        y, j, y2 = two(b)
        print(x + y if i != j else min(x + y2, x2 + y))


main()
