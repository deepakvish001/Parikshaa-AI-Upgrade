import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, cap = d[0], d[1]
    a = d[2:]
    best = 0
    for i in range(1, n + 1):
        c = 0
        for x in a[:i]:
            c = max(0, c + x)
        best = max(best, c)
        if c > cap:
            print(i, best)
            return
    print(-1, best)


main()
