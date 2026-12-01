import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    h = [int(x) for x in data[2:2 + n]]
    best = 0   # TODO: the smallest (tallest - shortest) over all teams of k students
    print(best)


main()
