import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k, m, r = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    p = [int(x) for x in data[4:4 + n]]
    count = 0
    # TODO: count the windows of k days in a row whose total leaves remainder r when divided by m
    print(count)


main()
