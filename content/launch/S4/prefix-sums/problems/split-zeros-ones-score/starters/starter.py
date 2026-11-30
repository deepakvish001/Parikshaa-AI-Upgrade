import sys


def solve(n, s):
    # TODO: s is the belt as a string of n characters '0' (raw) and '1' (ripe).
    # Return the best score and the smallest divider p (1 <= p <= n - 1) that reaches it.
    return 0, 0


def main():
    data = sys.stdin.buffer.read().split()
    n, s = int(data[0]), data[1].decode()
    best, cut = solve(n, s)
    print(best, cut)


main()
