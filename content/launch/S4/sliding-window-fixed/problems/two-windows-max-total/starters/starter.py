import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    v = [int(x) for x in data[2:2 + n]]   # v[0..n-1]: day 1 is v[0]
    # TODO: the best total of 2 blocks of k days that do not share a day
    ans = 0
    print(ans)


main()
