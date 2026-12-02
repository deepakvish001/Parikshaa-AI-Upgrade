import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for k in range(1, q + 1):
        x = int(data[k])
        bits = format(x, "b")  # the binary text of x, only for the dry run
        # -x is ~x + 1: the lowest 1 of x stays 1, every bit above it flips, so the AND keeps only that 1.
        low = x & -x  # viz: low
        # low is 2^i; a power of two 2^i has bit_length i + 1.
        i = low.bit_length() - 1  # viz: index
        out.append(f"{low} {i}")
    sys.stdout.write("\n".join(out) + "\n")


main()
