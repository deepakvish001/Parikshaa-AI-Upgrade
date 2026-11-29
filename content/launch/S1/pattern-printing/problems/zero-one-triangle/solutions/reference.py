import sys


def main():
    n = int(sys.stdin.read().split()[0])      # viz: read-n
    for i in range(1, n + 1):
        row = ""
        for j in range(1, i + 1):
            if (i + j) % 2 == 0:
                d = 1
            else:
                d = 0
            if j > 1:
                row += " "
            row += str(d)
        print(row)                            # viz: row


main()
