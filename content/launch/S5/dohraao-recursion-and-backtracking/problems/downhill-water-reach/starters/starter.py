import sys


def water_reach(n, parent):
    # Tanks are 1..n; parent[v] is the tank above v in the pipe tree, 0 for the main tank.
    # Return (the largest reach, the sum of all reaches). The tree can be 10^5 tanks deep.
    # TODO: your code here
    return 0, 0


def main():
    data = sys.stdin.buffer.read().split()
    # read the input, solve, print
    n = int(data[0])
    parent = [0] + [int(x) for x in data[1:1 + n]]
    best, total = water_reach(n, parent)
    print(best, total)


main()
