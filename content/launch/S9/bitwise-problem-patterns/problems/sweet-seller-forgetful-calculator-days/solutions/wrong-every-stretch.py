import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:]]
    total = 0
    for first in range(n):
        s = x = 0
        for v in a[first:]:
            s += v
            x ^= v
            if s - x <= k:
                total += 1
    print(total)


main()
