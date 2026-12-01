import sys


def main():
    data = sys.stdin.read().split()
    r = int(data[0])
    c = int(data[1])                          # viz: read
    for i in range(1, r + 1):
        row = ""
        for j in range(1, c + 1):
            s = i + j                         # viz: cell
            if s % 2 == 0:
                row += "#"
            else:
                row += "."
        print(row)                            # viz: row


main()
