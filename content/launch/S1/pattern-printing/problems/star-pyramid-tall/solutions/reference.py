import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                          # viz: read-n
    for i in range(1, n + 1):
        spaces = n - i
        stars = 2 * i - 1                     # viz: counts
        for s in range(spaces):
            print(" ", end="")
        for t in range(stars):
            print("*", end="")
        print()                               # viz: row


main()
