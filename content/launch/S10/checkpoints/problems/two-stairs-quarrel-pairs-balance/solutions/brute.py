import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    pairs = [(data[2 + 2 * i] - 1, data[3 + 2 * i] - 1) for i in range(m)]
    best = -1
    for mask in range(1 << n):
        if all((mask >> u & 1) != (mask >> v & 1) for u, v in pairs):
            front = bin(mask).count("1")
            gap = abs(front - (n - front))
            if best < 0 or gap < best:
                best = gap
    print(best)


main()
