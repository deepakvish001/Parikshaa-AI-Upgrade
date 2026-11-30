import sys


def main():
    n = int(sys.stdin.read().split()[0])      # viz: read-n
    for r in range(1, 2 * n):
        if r <= n:
            i = r
        else:
            i = 2 * n - r                     # viz: mirror
        row = ""
        for j in range(n - i):
            row += " "
        row += "*"
        if i > 1:
            for j in range(2 * i - 3):
                row += " "
            row += "*"                        # viz: right-edge
        print(row)                            # viz: row


main()
