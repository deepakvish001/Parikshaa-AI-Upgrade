import sys


def count_hash(g):
    # Return the number of '#' cells in the whole grid g (a list of n strings of length m).
    total = 0
    # TODO: your code here
    return total


def best_row(g):
    # Return the row (counting from 1) with the most '#' cells; on a tie, the first such row.
    best = 0
    # TODO: your code here
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    g = data[2:2 + n]
    print(count_hash(g), best_row(g))


main()
