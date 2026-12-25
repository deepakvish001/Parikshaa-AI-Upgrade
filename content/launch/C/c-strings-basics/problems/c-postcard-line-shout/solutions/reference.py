import sys


def main():
    rows = sys.stdin.read().split("\n")
    for i in range(1, int(rows[0]) + 1):
        print("[" + rows[i].upper() + "]")


main()
