import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    s = [int(x) for x in data[2:2 + n]]
    ans = 0
    # TODO: the largest possible sweetness of the least sweet of the k + 1 parts
    print(ans)


main()
