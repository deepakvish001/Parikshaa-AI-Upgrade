import sys


def main():
    n, lo, hi, up, down, *a = map(int, sys.stdin.buffer.read().split())
    total = 0
    last = a[0]
    for x in a[1:]:
        now = min(max(x, last + lo), last + hi)
        total += up * (now - x) if now > x else down * (x - now)
        last = now
    print(total)


main()
