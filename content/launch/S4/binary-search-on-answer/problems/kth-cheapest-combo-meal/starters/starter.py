import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    p = [int(t) for t in data[3:3 + n]]
    d = [int(t) for t in data[3 + n:3 + n + m]]
    # TODO: print the price of the k-th cheapest combo and how many combos cost exactly that
    print(0, 0)


main()
