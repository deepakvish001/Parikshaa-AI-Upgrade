import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        x, l, r = int(data[1 + 3 * k]), int(data[2 + 3 * k]), int(data[3 + 3 * k])
        # r - l + 1 ones at the bottom: 2^(r - l + 1) - 1.
        ones = (1 << (r - l + 1)) - 1  # viz: ones
        mb = format(ones, "b") + "0" * l  # the binary text of the mask, only for the dry run
        # Move the block of ones up so it covers bits l .. r.
        mask = ones << l  # viz: mask
        # XOR with 1 flips a bit, XOR with 0 keeps it.
        y = x ^ mask  # viz: flip
        out.append(str(y))
    sys.stdout.write("\n".join(out) + "\n")


main()
