import sys


def bin_number(block, r, m):
    # Return the tag number mod m.
    part = 0
    shift = 1 % m
    for ch in block:
        part = (part * 10 + int(ch)) % m
        shift = shift * 10 % m
    value = part * (pow(shift, r, m) - 1) * pow(shift - 1, max(m - 2, 0), m) % m
    return value


def main():
    data = sys.stdin.read().split()
    print(bin_number(data[0], int(data[1]), int(data[2])))


main()
