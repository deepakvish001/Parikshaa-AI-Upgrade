import sys


def main():
    n = int(sys.stdin.read().split()[0])      # viz: read-n
    for i in range(1, n + 1):
        row = ""
        for s in range(n - i):
            row += " "
        for s in range(2 * i - 1):
            row += "*"
        print(row)                            # viz: top
    for i in range(n - 1, 0, -1):
        row = ""
        for s in range(n - i):
            row += " "
        for s in range(2 * i - 1):
            row += "*"
        print(row)                            # viz: bottom


main()
