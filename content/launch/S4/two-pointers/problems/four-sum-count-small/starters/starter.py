import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, t = int(data[0]), int(data[1])
    w = [int(v) for v in data[2:2 + n]]   # w[0..n-1], the weight of each packet
    total = 0
    # TODO: count the sets of 4 different packets i < j < k < l with total weight exactly t
    sys.stdout.write(str(total) + "\n")


main()
