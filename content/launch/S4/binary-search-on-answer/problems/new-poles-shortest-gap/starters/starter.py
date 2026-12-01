import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    p = [int(x) for x in data[2:2 + n]]
    ans = 0
    # TODO: the smallest possible longest gap with at most k new poles
    print(ans)


main()
