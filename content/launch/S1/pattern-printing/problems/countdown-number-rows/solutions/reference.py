import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                          # viz: read-n
    for i in range(1, n + 1):
        for k in range(n, i - 1, -1):
            if k < n:
                print(" ", end="")
            print(k, end="")
        print()                               # viz: row


main()
