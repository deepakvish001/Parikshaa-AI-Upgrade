import sys


def main():
    n = int(sys.stdin.read().split()[0])
    for i in range(1, n + 1):
        spaces = n - i                        # the pyramid formula: the funnel is pushed right, and the bottom star has no spaces
        stars = 2 * (n - i) + 1
        row = ""
        for s in range(spaces):
            row += " "
        for s in range(stars):
            row += "*"
        print(row)


main()
