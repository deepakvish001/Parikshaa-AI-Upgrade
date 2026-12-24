import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    pairs = [(int(data[2 + 2 * i]) - 1, int(data[3 + 2 * i]) - 1) for i in range(m)]
    best = -1
    for mask in range(2 ** n):
        if all((mask >> u) % 2 != (mask >> v) % 2 for u, v in pairs):
            paid = bin(mask).count("1")
            if best < 0 or paid < best:
                best = paid
    print(best)


main()
