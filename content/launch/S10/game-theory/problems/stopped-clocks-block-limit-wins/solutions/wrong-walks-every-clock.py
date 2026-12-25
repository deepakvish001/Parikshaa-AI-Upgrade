import sys


def count_limits(m, big, ranges):
    # ranges: list of (l, r). big is M. Return the number of limits in 1..M where the second keeper wins.
    check = 0
    for l, r in ranges:
        for x in range(l, r + 1):
            check ^= x & -x
    gray, plain = 0, 0
    for l, r in ranges:
        a = l - 1
        gray ^= r ^ (r >> 1) ^ a ^ (a >> 1)
        plain ^= r ^ a
    count, power = 0, 1
    while power <= big:
        value = (gray & (power - 1)) | (plain & power)
        if value == 0:
            count += min(big, 2 * power - 1) - power + 1  # viz: good
        power *= 2  # viz: level
    return count


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    pairs = list(zip(data[2::2], data[3::2]))
    print(count_limits(data[0], data[1], pairs))


main()
