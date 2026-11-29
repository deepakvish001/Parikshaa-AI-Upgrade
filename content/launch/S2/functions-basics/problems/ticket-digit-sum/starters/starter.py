import sys


def digit_sum(n):
    # Return the sum of the digits of n. Example: digit_sum(381) = 3 + 8 + 1 = 12.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        sa, sb = digit_sum(a), digit_sum(b)
        if sa > sb:
            out.append("FIRST")
        elif sa < sb:
            out.append("SECOND")
        else:
            out.append("EQUAL")
    sys.stdout.write("\n".join(out) + "\n")


main()
