import sys


def notice(records, limit):
    # TODO: your code here
    return []


def main():
    data = sys.stdin.read().split()
    n, limit = int(data[0]), int(data[1])
    records = [(data[i], data[i + 1], int(data[i + 2])) for i in range(2, 3 * n + 2, 3)]
    names = notice(records, limit)
    print(" ".join(names) if names else "none")


main()
