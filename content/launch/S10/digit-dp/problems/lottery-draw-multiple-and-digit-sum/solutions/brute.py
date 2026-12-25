import sys


def main():
    n, k, s = map(int, sys.stdin.read().split())
    total = 0
    for x in range(1, n + 1):
        if x % k == 0 and sum(map(int, str(x))) == s:
            total += 1
    print(total)


main()
