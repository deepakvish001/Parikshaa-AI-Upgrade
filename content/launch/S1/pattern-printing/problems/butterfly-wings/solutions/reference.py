import sys


def main():
    n = int(sys.stdin.read().split()[0])      # viz: read-n
    for r in range(1, 2 * n + 1):
        if r <= n:
            i = r
        else:
            i = 2 * n + 1 - r                 # viz: mirror
        gap = 2 * (n - i)                     # viz: gap
        row = ""
        for j in range(i):
            row += "*"
        for j in range(gap):
            row += " "
        for j in range(i):
            row += "*"
        print(row)                            # viz: row


main()
