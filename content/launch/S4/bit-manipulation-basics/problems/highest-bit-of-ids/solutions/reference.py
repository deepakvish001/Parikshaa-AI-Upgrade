import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for k in range(1, q + 1):
        x = int(data[k])
        xb = format(x, "b")  # the binary text of x, only for the dry run
        # bit_length is the number of bits x needs: 0 for x = 0, else the position of the top 1 plus 1.
        w = x.bit_length()  # viz: width
        h = w - 1  # viz: high
        out.append(f"{h} {w}")
    sys.stdout.write("\n".join(out) + "\n")


main()
