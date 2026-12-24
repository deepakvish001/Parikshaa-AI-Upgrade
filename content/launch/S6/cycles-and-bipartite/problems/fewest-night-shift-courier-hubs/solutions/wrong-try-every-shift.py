import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [(data[2 + 2 * i] - 1, data[3 + 2 * i] - 1) for i in range(m)]
    best = -1
    for mask in range(1 << n):
        if all((mask >> u & 1) != (mask >> v & 1) for u, v in roads):
            night = bin(mask).count("1")
            if best < 0 or night < best:
                best = night
    print(best)


main()
