import sys
import random


def kth_pair(n, k, ask):
    # Return (tile, frame) of the k-th smallest size.
    for j in range(1, n + 1):
        below, fit = 0, 0
        for i in range(1, n + 1):
            way = ask(i, j)
            below += way < 0
            if way == 0:
                fit = i
        if below == k - 1:
            return fit, j
    rng = random.Random(n * 1000003 + k)
    tiles = list(range(1, n + 1))
    frames = list(range(1, n + 1))
    while True:
        frame = frames[rng.randrange(len(frames))]
        smaller, bigger, partner = [], [], 0
        for tile in tiles:
            way = ask(tile, frame)
            if way < 0:
                smaller.append(tile)
            elif way > 0:
                bigger.append(tile)
            partner = tile if way == 0 else partner  # viz: try
        low, high = [], []
        for other in frames:
            if other == frame:
                continue
            if ask(partner, other) > 0:
                low.append(other)
            else:
                high.append(other)
        rank = len(smaller) + 1
        if k == rank:
            return partner, frame
        if k < rank:
            tiles, frames = smaller, low
        else:
            tiles, frames = bigger, high
            k -= rank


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

    print(*kth_pair(n, k, ask))


main()
