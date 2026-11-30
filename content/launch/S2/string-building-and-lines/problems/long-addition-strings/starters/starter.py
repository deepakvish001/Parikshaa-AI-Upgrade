import sys


def add_strings(a, b):
    # Return the sum of a and b, two non-negative numbers given as digit strings
    # (up to 10^5 digits, maybe with leading zeros), with no leading zeros ("0" for zero).
    # Add digit by digit from the right with a carry; do not turn them into numbers.
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = data[1 + 2 * k]
        b = data[2 + 2 * k]
        out.append(add_strings(a, b))
    sys.stdout.write("\n".join(out) + "\n")


main()
