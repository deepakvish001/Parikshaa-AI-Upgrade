import sys


def diagonal_difference(g):
    # Return |sum of the main diagonal - sum of the other diagonal| of the n x n grid g.
    n = len(g)
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    g = []
    k = 1
    for r in range(n):
        g.append([int(x) for x in data[k:k + n]])
        k += n
    print(diagonal_difference(g))


main()
