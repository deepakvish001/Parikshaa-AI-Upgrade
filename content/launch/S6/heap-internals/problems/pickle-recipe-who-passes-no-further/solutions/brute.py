import sys


def main():
    n, k = [int(x) for x in sys.stdin.read().split()]
    total = 0
    for member in range(k, n + 1):
        if 2 * member <= n:
            continue
        at = member
        while at > k:
            at //= 2
        if at == k:
            total += 1
    print(total)


main()
