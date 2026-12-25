import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q = data[0], data[1]
    sticks = data[2:2 + n]
    for i in range(q):
        l, r = data[2 + n + 2 * i], data[3 + n + 2 * i]
        part = sticks[l - 1:r]
        best = 0
        for mask in range(1, 1 << len(part)):
            chosen = [x for j, x in enumerate(part) if mask >> j & 1]
            length = sum(chosen)
            if length % 2 == 0 and 2 * max(chosen) < length:
                best = max(best, length)
        print(best)


main()
