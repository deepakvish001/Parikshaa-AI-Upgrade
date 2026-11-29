import sys

# Up, down, left, right as (row change, column change).
DR = [-1, 1, 0, 0]
DC = [0, 0, -1, 1]


def count_lone(g):
    # Return how many '#' cells have no '#' among their 4 neighbours (up, down, left, right).
    # Cells outside the map do not count as neighbours.
    # TODO: your code here
    return 0


def count_border(g):
    # Return how many '#' cells are in the first or last row or the first or last column.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    g = [data[2 + r].decode() for r in range(n)]
    sys.stdout.write(str(count_lone(g)) + " " + str(count_border(g)) + "\n")


main()
