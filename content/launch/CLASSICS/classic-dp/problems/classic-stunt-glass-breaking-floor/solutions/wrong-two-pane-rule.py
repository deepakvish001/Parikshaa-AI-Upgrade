import sys


def main():
    k, n = map(int, sys.stdin.read().split())
    if k == 1:
        print(n)
        return
    m = 0
    while m * (m + 1) // 2 < n:
        m += 1
    print(m)


main()
