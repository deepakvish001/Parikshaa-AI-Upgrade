import sys


def digit_sum(n):
    # Return the sum of the digits of n.
    # TODO: your code here
    return 0


def solve(n, out):
    # Replace n by digit_sum(n) until n has one digit, and count the rounds.
    # Then add the line "<digit> <rounds>" to out.
    # TODO: your code here
    out.append("0 0")


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        solve(int(data[k]), out)
    sys.stdout.write("\n".join(out) + "\n")


main()
