import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    s = data[2].decode()   # the n beads, one lowercase letter each
    best = 0
    # TODO: find the length of the longest piece in which every letter that appears, appears at least k times
    print(best)


main()
