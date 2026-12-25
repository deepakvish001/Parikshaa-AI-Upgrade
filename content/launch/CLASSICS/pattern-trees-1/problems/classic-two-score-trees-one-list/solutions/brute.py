import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    m = int(data[n + 1])
    keys = [int(x) for x in data[1:n + 1] + data[n + 2:n + 2 + m]]
    print(*sorted(keys))


main()
