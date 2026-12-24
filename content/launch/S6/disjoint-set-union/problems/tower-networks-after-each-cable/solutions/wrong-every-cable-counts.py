import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    for i in range(1, m + 1):
        print(n - i)


main()
