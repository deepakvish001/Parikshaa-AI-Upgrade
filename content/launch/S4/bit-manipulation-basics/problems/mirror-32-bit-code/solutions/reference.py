import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for t in range(1, q + 1):
        x = int(data[t])
        # Bits are numbered from 0. Reversing sends bit i to bit 31 - i. We do it in 5 rounds:
        # swap neighbouring bits, then pairs, then groups of 4, 8 and 16 bits.
        y = x
        y = ((y >> 1) & 0x55555555) | ((y & 0x55555555) << 1)  # viz: s1
        y = ((y >> 2) & 0x33333333) | ((y & 0x33333333) << 2)  # viz: s2
        y = ((y >> 4) & 0x0F0F0F0F) | ((y & 0x0F0F0F0F) << 4)  # viz: s4
        y = ((y >> 8) & 0x00FF00FF) | ((y & 0x00FF00FF) << 8)  # viz: s8
        y = (y >> 16) | ((y & 0x0000FFFF) << 16)  # viz: s16
        out.append(str(y))
    sys.stdout.write("\n".join(out) + "\n")


main()
