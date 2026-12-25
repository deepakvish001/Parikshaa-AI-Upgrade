import sys


DIGITS = "0123456789ABCDEF"


def change_base(code, a, b):
    # code is written in base a. Return the same number written in base b.
    value = 0
    for i, ch in enumerate(code):
        value = value * a + DIGITS.find(ch)  # viz: read
    out = ""
    while value > 0:
        out = DIGITS[value % b % 16] + out  # viz: write
        value //= b
    return out or "0"


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        a, b, code = int(data[3 * i + 1]), int(data[3 * i + 2]), data[3 * i + 3]
        print(change_base(code, a, b))


main()
