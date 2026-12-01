import sys


def solve(lines):
    # TODO: lines[0] is q, then 1 operation per line.
    # Return the lines to print: one for every popn, popw and sizes.
    return []


def main():
    lines = sys.stdin.read().split("\n")
    sys.stdout.write("\n".join(map(str, solve(lines))) + "\n")


main()
