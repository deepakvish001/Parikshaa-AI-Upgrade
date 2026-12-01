import sys


def main():
    n = int(sys.stdin.read().split()[0])      # viz: read-n
    for i in range(1, n + 1):
        row = ""
        for j in range(1, n + 1):
            k = min(i, j, n + 1 - i, n + 1 - j)   # viz: ring
            if j > 1:
                row += " "
            row += str(k)
        print(row)                            # viz: row


main()
