import sys


def most_sacks(r, c, field):
    i = j = 0
    total = field[0][0]
    while i < r - 1 or j < c - 1:
        if i == r - 1 or (j < c - 1 and field[i][j + 1] >= field[i + 1][j]):
            j += 1
        else:
            i += 1
        total += field[i][j]
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c = data[0], data[1]
    field = [data[2 + i * c:2 + (i + 1) * c] for i in range(r)]
    print(most_sacks(r, c, field))


main()
