import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = [[int(x) for x in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
    # Staircase from the bottom-left corner. Rows fall to the right, columns fall downwards.
    i, j = n - 1, 0
    count = 0
    while i >= 0 and j < m:
        if g[i][j] < 0:
            # g[i][j] is negative, so is everything to its right in row i.
            count += m - j  # viz: neg
            i -= 1
        else:
            # g[i][j] >= 0, so is everything above it in column j: no negatives left there.
            j += 1  # viz: move
    sys.stdout.write(f"{count}\n")


main()
