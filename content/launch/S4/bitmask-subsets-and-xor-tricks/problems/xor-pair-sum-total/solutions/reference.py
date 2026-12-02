import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    mx = max(a)
    total = 0
    b = 0
    # Bit b adds val = 2^b for every pair with 1 value that has the bit and 1 that does not:
    # ones * zeros such pairs. Bits above the largest value are 0 everywhere and add nothing.
    while mx >> b:
        val = 1 << b
        ones = sum((x >> b) & 1 for x in a)
        zeros = n - ones
        part = ones * zeros * val
        total += part   # viz: bit
        b += 1
    print(total)


main()
