import sys


def fewest_swaps(seat):
    row = list(seat)
    where = [0] * (len(row) + 1)
    for i, child in enumerate(row):
        where[child] = i
    swaps = 0
    for i in range(0, len(row), 2):
        first = row[i]
        partner = first + 1 if first % 2 == 1 else first - 1
        if row[i + 1] != partner:  # viz: bench
            other = row[i + 1]
            j = 0
            while row[j] != partner:
                j += 1
            row[i + 1], row[j] = partner, other
            where[partner], where[other] = i + 1, j
            swaps += 1
    return swaps


def main():
    data = sys.stdin.read().split()
    print(fewest_swaps([int(x) for x in data[1:]]))


main()
