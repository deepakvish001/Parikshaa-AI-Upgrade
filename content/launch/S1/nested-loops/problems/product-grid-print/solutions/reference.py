import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    m = int(data[1])                         # viz: read
    for i in range(1, n + 1):
        line = ""
        for j in range(1, m + 1):
            if j > 1:
                line += " "
            line += str(i * j)               # viz: cell
        print(line)                          # viz: row


main()
