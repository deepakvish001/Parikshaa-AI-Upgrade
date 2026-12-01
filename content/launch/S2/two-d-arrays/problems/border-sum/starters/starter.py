import sys


def border_sum(g):
    # Return the sum of the cells on the outer border of the grid g, each cell counted once.
    total = 0
    # TODO: your code here
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = []
    k = 2
    for r in range(n):
        g.append([int(x) for x in data[k:k + m]])
        k += m
    print(border_sum(g))


main()
