import sys


def count_theories(n, log):
    # log is the list of place codes. Return the count modulo 1000000007.
    mod = 1000000007
    end = [0] * 100001
    total = 0
    for code in log:
        fresh = (1 + total - end[code]) % mod
        total = (total - end[code] + fresh) % mod  # viz: add
        end[code] = fresh
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_theories(data[0], data[1:]))


main()
