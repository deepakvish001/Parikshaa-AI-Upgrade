import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    codes = [int(x) for x in data[1:1 + n]]
    total = 0
    for c in codes:
        total ^= c
    x = 0
    for c in sorted(codes, reverse=True):
        y = x ^ c
        if min(y, y ^ total) > min(x, x ^ total):
            x = y
    print(min(x, x ^ total))


main()
