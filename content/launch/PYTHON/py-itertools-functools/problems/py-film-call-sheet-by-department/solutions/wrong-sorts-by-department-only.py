import sys


from itertools import groupby


def call_sheet(entries):
    rows = []
    for dept, group in groupby(sorted(entries, key=lambda e: e[0]), key=lambda e: e[0]):
        names = [name for _, name in group]
        rows.append(" ".join([dept, str(len(names))] + names))
    return rows


def main():
    n = int(sys.stdin.readline())
    entries = [tuple(sys.stdin.readline().split()) for _ in range(n)]
    for row in call_sheet(entries):
        print(row)


main()
