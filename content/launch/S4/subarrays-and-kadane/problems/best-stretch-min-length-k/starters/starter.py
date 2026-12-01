import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    p = [int(x) for x in data[2:2 + n]]   # p[0..n-1]: day d is p[d - 1]
    ans = 0
    # TODO: the best total of at least k days in a row
    sys.stdout.write(str(ans) + "\n")


main()
