import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                         # viz: read
    for i in range(1, n + 1):
        row_sum = 0
        for j in range(1, n + 1):
            row_sum += i * j                 # viz: add
        print(row_sum)                       # viz: row


main()
