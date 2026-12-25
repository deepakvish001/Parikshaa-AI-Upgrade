import sys


def shortest_row(s):
    row = list(s)
    total = 0
    stuck = True
    for i in range(len(row)):
        total = (total + (1 if row[i] == "M" else 2)) % 3  # viz: leaf
        if i > 0 and row[i] == row[i - 1]:
            stuck = False
    if stuck:
        return len(row)
    return 2 if total == 0 else 1


def main():
    data = sys.stdin.read().split()
    for s in data[1:]:
        print(shortest_row(s))


main()
