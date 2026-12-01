import sys


def main():
    n = int(sys.stdin.read().split()[0])      # viz: read-n
    for r in range(1, 4):
        last = 0
        for j in range(1, n + 1):
            if j % 4 == 2:
                w = 1
            elif j % 4 == 0:
                w = 3
            else:
                w = 2
            if w == r:
                last = j
        row = ""                              # viz: last
        for j in range(1, last + 1):
            if j % 4 == 2:
                w = 1
            elif j % 4 == 0:
                w = 3
            else:
                w = 2
            if w == r:
                row += "*"
            else:
                row += " "
        print(row)                            # viz: row


main()
