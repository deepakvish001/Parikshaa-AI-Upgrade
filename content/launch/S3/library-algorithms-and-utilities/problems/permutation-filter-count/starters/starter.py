import sys


def solve(n, d, prices):
    # TODO: return 2 lines: the number of good rows, then the first good row in dictionary
    # order (prices joined by spaces) or "NONE". Python has no next_permutation: write it.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    n, d = int(data[0]), int(data[1])
    prices = [int(x) for x in data[2:2 + n]]
    sys.stdout.write("\n".join(solve(n, d, prices)) + "\n")


main()
