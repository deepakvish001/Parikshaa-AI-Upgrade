import sys


def main():
    n = int(sys.stdin.read().split()[0])      # viz: read-n
    for i in range(1, n + 1):
        other = n + 1 - i
        if i > other:
            last = i
        else:
            last = other
        row = ""                              # viz: last
        for j in range(1, last + 1):
            if j == i or j == other:
                row += "*"
            else:
                row += " "
        print(row)                            # viz: row


main()
