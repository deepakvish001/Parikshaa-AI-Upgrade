import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    print(*sorted(int(x) for x in data[2:2 + k]))


main()
