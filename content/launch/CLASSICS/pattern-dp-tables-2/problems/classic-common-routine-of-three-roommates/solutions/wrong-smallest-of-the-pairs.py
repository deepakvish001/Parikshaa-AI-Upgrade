import sys


def pair(a, b):
    row = [0] * (len(b) + 1)
    for x in a:
        diagonal = 0
        for j, y in enumerate(b):
            keep = row[j + 1]
            row[j + 1] = diagonal + 1 if x == y else max(row[j + 1], row[j])
            diagonal = keep
    return row[-1]


def main():
    a, b, c = sys.stdin.read().split()
    print(min(pair(a, b), pair(a, c), pair(b, c)))


main()
