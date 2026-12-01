import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for c in range(t):
        n, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
        # TODO: build a line of 1..n with exactly k out-of-order pairs, or -1
        out.append("")
    sys.stdout.write("\n".join(out) + "\n")


main()
