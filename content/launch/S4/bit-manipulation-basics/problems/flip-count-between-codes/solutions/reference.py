import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        # A bit of a ^ b is 1 exactly where a and b differ.
        x = a ^ b  # viz: xor
        xb = format(x, "b")  # the binary text of x, only for the dry run
        d = xb.count("1")  # viz: count
        # x & -x keeps the lowest 1 of x; if the codes are equal there is no differing bit.
        j = (x & -x).bit_length() - 1 if x else -1  # viz: low
        out.append(f"{d} {j}")
    sys.stdout.write("\n".join(out) + "\n")


main()
