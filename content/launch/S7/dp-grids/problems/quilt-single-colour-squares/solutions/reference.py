import sys


def count_squares(quilt):
    # quilt[i] is row i as a string. Return the number of plain square pieces.
    m = len(quilt[0])
    total = 0
    above = [0] * m
    for i, row in enumerate(quilt):
        side = [1] * m
        for j in range(m):
            colour = row[j]
            if i > 0 and j > 0 and row[j - 1] == colour and quilt[i - 1][j] == colour and quilt[i - 1][j - 1] == colour:
                side[j] = 1 + min(side[j - 1], above[j], above[j - 1])
            total += side[j]  # viz: patch
        above = side
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(count_squares(data[2:2 + n]))


main()
