import sys


def main():
    rows = sys.stdin.read().split("\n")
    for row in rows[1:int(rows[0]) + 1]:
        parts = row[1:-1].split("|")
        print(len(parts), "".join("[" + p + "]" for p in parts))


main()
