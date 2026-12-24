import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    w = d[2:2 + n]
    cap = d[2 + n:2 + n + k]
    b, used = 0, 0
    for x in w:
        while b < k and used + x > cap[b]:
            b, used = b + 1, 0
        if b == k:
            print(-1)
            return
        used += x
    print(b + 1)


main()
