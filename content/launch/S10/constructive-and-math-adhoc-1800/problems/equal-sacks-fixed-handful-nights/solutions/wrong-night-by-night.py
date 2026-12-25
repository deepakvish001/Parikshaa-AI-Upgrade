import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k, a = d[0], d[1], d[2:]
    a.sort()
    nights = 0
    while a[0] != a[-1]:
        for i in range(k):
            a[i] += 1
        a.sort()
        nights += 1
        if n == k:
            nights = -1
            break
    print(nights)


main()
