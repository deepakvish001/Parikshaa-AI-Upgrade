import sys


def main():
    data = sys.stdin.read().split()
    a = [int(v) for v in data[1:]]
    total = 0
    for i in range(len(a)):
        for j in range(i + 1, len(a)):
            x, y, carry = a[i], a[j], 0
            while x or y or carry:
                carry = 1 if (x & 1) + (y & 1) + carry >= 2 else 0
                total += carry
                x >>= 1
                y >>= 1
    print(total)


main()
