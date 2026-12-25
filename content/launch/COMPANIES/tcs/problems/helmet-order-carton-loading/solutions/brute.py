import sys


def main():
    n, s, k, c, m, f = map(int, sys.stdin.read().split())
    best = None
    x = 0
    while x <= m and (x == 0 or (x - 1) * k < n):
        total = x * c
        have = x * k
        if have < n:
            total += (n - have) * s
        if x:
            total += f
        if best is None or total < best:
            best = total
        x += 1
    print(best)


main()
