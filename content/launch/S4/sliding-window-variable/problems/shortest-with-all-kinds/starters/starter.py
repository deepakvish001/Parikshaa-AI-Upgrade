import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # TODO: find the shortest block of stalls l..r (1-based) that sells every sweet of the row,
    # the leftmost one on a tie
    l, r = 0, 0
    sys.stdout.write(f"{l} {r}\n")


main()
