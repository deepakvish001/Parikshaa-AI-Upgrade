import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    a = data[2:2 + n]
    at = 2 + n
    for i in range(q):
        l, r, f = data[at + 3 * i:at + 3 * i + 3]
        high, total = 0, 0
        for p in range(l - 1, r):
            if a[p] > high:
                high = a[p]
            total += high
        print(max(total, f * (r - l + 1)))


main()
