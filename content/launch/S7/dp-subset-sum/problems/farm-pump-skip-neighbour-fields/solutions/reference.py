import sys


def most_water(n, t, w):
    # Return the largest total at most t with no two neighbouring fields.
    mask = (1 << (t + 1)) - 1
    before, last = 1, 1
    for x in w:
        now = (last | (before << x)) & mask
        before, last = last, now  # viz: field
    return last.bit_length() - 1


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(most_water(data[0], data[1], data[2:]))


main()
