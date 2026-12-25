import sys


def bin_number(block, r, m):
    # Return the tag number mod m.
    part = 0
    shift = 1 % m
    for ch in block:
        part = (part * 10 + int(ch)) % m
        shift = shift * 10 % m
    value = 0
    while r > 0:
        if r & 1:
            value = (value * shift + part) % m
        part = (part * shift + part) % m  # viz: double
        shift = shift * shift % m
        r >>= 1
    return value


def main():
    data = sys.stdin.read().split()
    print(bin_number(data[0], int(data[1]), int(data[2])))


main()
