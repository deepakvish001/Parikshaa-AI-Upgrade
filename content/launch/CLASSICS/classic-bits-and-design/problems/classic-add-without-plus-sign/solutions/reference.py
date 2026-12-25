import sys


def add_fares(a, b):
    # Return a + b without using + or - .
    mask = 0xFFFFFFFF
    a &= mask
    b &= mask
    while b:
        a, b = a ^ b, ((a & b) << 1) & mask  # viz: carry
    if a >> 31:
        return ~(a ^ mask)
    return a


def main():
    data = sys.stdin.read().split()
    for k in range(int(data[0])):
        print(add_fares(int(data[2 * k + 1]), int(data[2 * k + 2])))


main()
