import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    L = [int(x) for x in data[2:2 + n]]
    ans = 0
    # TODO: the largest whole length x that gives at least k pieces (0 if none)
    print(ans)


main()
