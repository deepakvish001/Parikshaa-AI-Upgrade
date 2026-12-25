import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, x = data[:2]
    periods = data[2:]
    if all(periods.count(p) % 2 == 0 for p in periods):
        print(-1)
        return
    second = 0
    seen = 0
    while seen < x:
        second += 1
        rings = 0
        for p in periods:
            if second % p == 0:
                rings += 1
        seen += rings % 2
    print(second)


main()
