import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, k = data[0], data[1], data[2]
    first = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    base = 3 + 2 * n
    second = [(data[base + 2 * i], data[base + 2 * i + 1]) for i in range(m)]
    blocks = 0
    earliest = -1
    for a, b in first:
        for c, d in second:
            start = a if a > c else c
            end = b if b < d else d
            if end - start >= k:
                blocks += 1
                if earliest < 0 or start < earliest:
                    earliest = start
    print(blocks, earliest)


main()
