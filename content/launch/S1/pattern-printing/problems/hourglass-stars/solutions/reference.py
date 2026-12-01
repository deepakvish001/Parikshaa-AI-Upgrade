import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                          # viz: read
    for i in range(1, n + 1):
        lead = i - 1
        stars = 2 * (n - i) + 1               # viz: top
        row = ""
        for s in range(lead):
            row += " "
        for k in range(stars):
            row += "*"
        print(row)                            # viz: print-top
    for i in range(2, n + 1):
        lead = n - i
        stars = 2 * i - 1                     # viz: bottom
        row = ""
        for s in range(lead):
            row += " "
        for k in range(stars):
            row += "*"
        print(row)                            # viz: print-bottom


main()
