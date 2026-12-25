import sys


def main():
    n, a, b = map(int, sys.stdin.read().split())
    def ask(lo, hi):
        return ((lo <= a <= hi) + (lo <= b <= hi)) % 2
    lo, hi = 1, n
    while True:
        mid = (lo + hi) // 2
        if ask(lo, mid):
            break
        if hi - lo <= 1:
            break
        hi = mid
    found = []
    for l, r in ((lo, (lo + hi) // 2), ((lo + hi) // 2 + 1, hi)):
        while l < r:
            m = (l + r) // 2
            if ask(l, m):
                r = m
            else:
                l = m + 1
        found.append(l)
    print(*sorted(found))


main()
