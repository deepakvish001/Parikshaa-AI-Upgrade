import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])                          # viz: read-t
    for tc in range(1, t + 1):
        n = int(data[tc])                     # viz: read-n
        if tc > 1:
            print()                           # viz: gap
        for i in range(1, n + 1):
            row = ""
            for j in range(i):
                row += "*"
            print(row)                        # viz: row


main()
