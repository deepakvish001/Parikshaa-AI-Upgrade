import sys


def call_sheet(entries):
    # TODO: return one row for each department
    return []


def main():
    n = int(sys.stdin.readline())
    entries = [tuple(sys.stdin.readline().split()) for _ in range(n)]
    for row in call_sheet(entries):
        print(row)


main()
