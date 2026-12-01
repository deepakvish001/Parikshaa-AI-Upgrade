import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = data[1].decode()   # s[0..n-1], each '1' or '0'
    best = 0
    # TODO: the longest run of '1's left after striking out exactly 1 day
    print(best)


main()
