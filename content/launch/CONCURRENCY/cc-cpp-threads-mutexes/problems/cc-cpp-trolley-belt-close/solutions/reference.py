import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(d[0]):
        cap, p, c, n = d[at:at + 4]
        at += 4
        a = d[at:at + n]
        at += n
        full = min(cap, n)
        print(n, sum(a), "ok", full, full, c)


main()
