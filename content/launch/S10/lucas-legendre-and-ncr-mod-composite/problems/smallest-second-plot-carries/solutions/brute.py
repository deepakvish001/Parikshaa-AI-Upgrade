import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        a, low, p, e = (int(x) for x in data[4 * i + 1:4 * i + 5])
        b = low
        while True:
            x, y, carry, total = a, b, 0, 0
            while x or y:
                carry = 1 if x % p + y % p + carry >= p else 0
                total += carry
                x //= p
                y //= p
            if total >= e:
                break
            b += 1
        print(b)


main()
