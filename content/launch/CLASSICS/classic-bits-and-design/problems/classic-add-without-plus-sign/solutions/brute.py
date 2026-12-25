import sys


def main():
    data = sys.stdin.read().split()
    for k in range(int(data[0])):
        a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        carry, total = 0, 0
        for i in range(32):
            x, y = (a >> i) & 1, (b >> i) & 1
            total |= (x ^ y ^ carry) << i
            carry = (x & y) | (carry & (x ^ y))
        if total >> 31:
            total -= 1 << 32
        print(total)


main()
