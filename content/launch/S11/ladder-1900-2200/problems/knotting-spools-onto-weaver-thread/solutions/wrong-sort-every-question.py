import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    spool = data[2:n + 2]
    for i in range(q):
        l, r, x = data[n + 2 + 3 * i: n + 5 + 3 * i]
        length = x
        for s in sorted(spool[l - 1:r]):
            if s > length:
                break
            length += s
        print(length)


main()
