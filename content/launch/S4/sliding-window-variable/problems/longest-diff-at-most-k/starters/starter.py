import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    t = [int(v) for v in data[2:2 + n]]   # t[0..n-1], the readings minute by minute
    best = 0
    # TODO: the longest stretch of minutes whose highest minus lowest reading is at most k
    print(best)


main()
