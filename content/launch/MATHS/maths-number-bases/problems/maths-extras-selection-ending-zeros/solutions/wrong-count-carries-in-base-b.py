import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        n, r, b = data[1 + 3 * i:4 + 3 * i]
        x, y, carry, total = r, n - r, 0, 0
        while x or y:
            carry = 1 if x % b + y % b + carry >= b else 0
            total += carry
            x //= b
            y //= b
        print(total)


main()
