import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:]]
    total = 0
    for first in range(n):
        x = 0
        for v in a[first:]:
            x ^= v
            total += x * x
    print(total % 1000000007)


main()
