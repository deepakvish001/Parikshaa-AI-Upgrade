import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    ends = [int(x) for x in data[2:]]
    print(*[sum(1 for e in ends if e == room) for room in range(1, n + 1)])


main()
