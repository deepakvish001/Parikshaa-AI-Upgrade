import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                         # viz: read
    for i in range(1, n + 1):
        for j in range(i + 1, n + 1):
            print(i, j)                      # viz: pair


main()
