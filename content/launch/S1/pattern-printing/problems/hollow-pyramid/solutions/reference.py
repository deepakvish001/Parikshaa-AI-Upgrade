import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                          # viz: read
    for i in range(1, n + 1):
        lead = n - i
        width = 2 * i - 1                     # viz: shape
        row = ""
        for s in range(lead):
            row += " "
        for k in range(1, width + 1):
            if k == 1 or k == width or i == n:
                row += "*"
            else:
                row += " "
        print(row)                            # viz: row


main()
