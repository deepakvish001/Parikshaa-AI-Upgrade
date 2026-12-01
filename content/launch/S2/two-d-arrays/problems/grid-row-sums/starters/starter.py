import sys


def row_sums(g):
    # Return a list of n numbers: box r holds the total of row r of the grid g.
    n = len(g)
    sums = [0] * n
    # TODO: your code here
    return sums


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = []
    k = 2
    for r in range(n):
        g.append([int(x) for x in data[k:k + m]])
        k += m
    sums = row_sums(g)
    sys.stdout.write("\n".join(map(str, sums)) + "\n")


main()
