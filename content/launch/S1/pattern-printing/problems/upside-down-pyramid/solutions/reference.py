import sys


def main():
    n = int(sys.stdin.read().split()[0])      # viz: read-n
    for i in range(1, n + 1):
        spaces = i - 1
        stars = 2 * (n - i) + 1               # viz: counts
        row = ""
        for s in range(spaces):
            row += " "
        for s in range(stars):
            row += "*"
        print(row)                            # viz: row


main()
