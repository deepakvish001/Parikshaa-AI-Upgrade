import sys
import random


def kth_pair(n, k, ask):
    # Return (tile, frame) of the k-th smallest size.
    # TODO: your code here
    return 0, 0


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    tiles = [0] + data[2:2 + n]
    frames = [0] + data[2 + n:]
    used = [0]

    def ask(i, j):
        used[0] += 1
        if used[0] > 30 * n + 100:
            print("Too many questions")
            sys.exit(0)
        return (tiles[i] > frames[j]) - (tiles[i] < frames[j])

    # call kth_pair and print
    pass


main()
