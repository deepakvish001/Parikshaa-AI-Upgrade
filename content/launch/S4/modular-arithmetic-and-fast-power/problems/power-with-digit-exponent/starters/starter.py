import sys


def solve(a, b):
    # TODO: a is an int, b is the exponent as a string of up to 10^5 digits.
    # Return a^b mod 1000000007 (with 0^0 = 1).
    return 0


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    out = []
    for i in range(q):
        out.append(str(solve(int(data[1 + 2 * i]), data[2 + 2 * i])))
    sys.stdout.write("\n".join(out) + "\n")


main()
