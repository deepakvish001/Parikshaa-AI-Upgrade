import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, d = data[0], data[1], data[2]
    a = data[3:3 + n]
    at = 3 + n
    for _ in range(q):
        l, r = data[at], data[at + 1]
        at += 2
        zones = 1
        low = high = a[l - 1]
        for i in range(l, r):
            v = a[i]
            if v < low:
                low = v
            elif v > high:
                high = v
            if high - low > d:
                zones += 1
                low = high = v
        print(zones)


main()
