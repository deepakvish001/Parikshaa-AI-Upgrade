import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                          # viz: read-n
    for i in range(1, n + 1):
        for s in range(n - i):
            print(" ", end="")                # viz: space
        for d in range(i, 0, -1):
            print(d, end="")
        print()                               # viz: row


main()
