import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]   # the card numbers
    # TODO: the longest chain after buying at most 1 new card
    best = 0
    print(best)


main()
