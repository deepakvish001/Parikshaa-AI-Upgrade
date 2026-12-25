import sys


def fewest_stamps(a, b, c):
    # Return the smallest number of stamps that make exactly c, or -1.
    if a < b:
        a, b = b, a
    r0, r1, s0, s1 = a, b, 1, 0
    while r1:
        q = r0 // r1
        r0, r1, s0, s1 = r1, r0 - q * r1, s1, s0 - q * s1  # viz: euclid
    if c % r0:
        return -1
    step = b // r0
    x = (c // r0) % step * (s0 % step) % step
    most = c // a
    if x > most:
        return -1
    x += (most - x) // step * step
    return x + (c - a * x) // b


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        print(fewest_stamps(*data[1 + 3 * i: 4 + 3 * i]))


main()
