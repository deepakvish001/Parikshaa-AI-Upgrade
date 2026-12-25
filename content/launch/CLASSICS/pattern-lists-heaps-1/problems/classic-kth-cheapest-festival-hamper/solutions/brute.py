import sys
import itertools


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, k, a = data[0], data[1], data[2], data[3:]
    rows = [a[i * c:(i + 1) * c] for i in range(r)]
    print(sorted(map(sum, itertools.product(*rows)))[k - 1])


main()
