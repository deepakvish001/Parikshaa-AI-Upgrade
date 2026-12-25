import sys


def most_water(n, t, w):
    # Return the largest total at most t with no two neighbouring fields.
    mask = (1 << (t + 1)) - 1
    answer = 0
    for half in (w[0::2], w[1::2]):
        bits = 1
        for x in half:
            bits = (bits | (bits << x)) & mask
        answer = max(answer, bits.bit_length() - 1)
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(most_water(data[0], data[1], data[2:]))


main()
