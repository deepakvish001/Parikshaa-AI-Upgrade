import sys

# The 4 neighbours: up, down, left, right.
dr = [-1, 1, 0, 0]
dc = [0, 0, -1, 1]


def count_peaks(g):
    # Return how many cells are strictly bigger than every neighbour they have.
    n = len(g)
    m = len(g[0])
    peaks = 0
    # TODO: your code here
    return peaks


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = []
    k = 2
    for r in range(n):
        g.append([int(x) for x in data[k:k + m]])
        k += m
    sys.stdout.write(str(count_peaks(g)) + "\n")


main()
