import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                          # viz: read
    for i in range(1, n + 1):
        row = ""
        for s in range(n - i):
            row += " "
        for d in range(1, i + 1):
            row += str(d)                     # viz: up
        for d in range(i - 1, 0, -1):
            row += str(d)                     # viz: down
        print(row)                            # viz: row


main()
