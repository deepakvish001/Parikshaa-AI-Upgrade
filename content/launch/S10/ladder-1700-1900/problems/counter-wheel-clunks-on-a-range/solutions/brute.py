import sys


def clunks(x, k):
    carry = total = 0
    while x or k:
        carry = 1 if x % 10 + k % 10 + carry >= 10 else 0
        total += carry
        x //= 10
        k //= 10
    return total


def main():
    for _ in range(int(sys.stdin.readline())):
        low, high, k, c = map(int, sys.stdin.readline().split())
        good = 0
        for x in range(low, high + 1):
            if clunks(x, k) == c:
                good += 1
        print(good)


main()
