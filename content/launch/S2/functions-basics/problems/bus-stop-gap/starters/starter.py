import sys


def abs_diff(x, y):
    # Return the distance between markers x and y. It is never negative.
    # Write the if yourself: do not use abs().
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        x, y = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        out.append(str(abs_diff(x, y)))
    sys.stdout.write("\n".join(out) + "\n")


main()
