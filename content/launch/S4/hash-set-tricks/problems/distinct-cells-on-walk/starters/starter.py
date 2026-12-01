import sys


def solve(n, s):
    # TODO: walk the route s of n letters from (0, 0) and return how many different
    # cells are visited, the start included.
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = data[1].decode()
    sys.stdout.write(str(solve(n, s)) + "\n")


main()
