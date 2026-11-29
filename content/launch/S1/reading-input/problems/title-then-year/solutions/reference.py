import sys


def main():
    title = sys.stdin.readline().rstrip("\r\n")   # viz: title
    year = int(sys.stdin.readline())              # viz: year
    card = title + " (" + str(year) + ")"         # viz: build
    print(card)                                   # viz: print


main()
