def kth_pair(n, k, ask):
    rng = random.Random(5)
    order = []
    stack = [(list(range(1, n + 1)), list(range(1, n + 1)))]
    while stack:
        item = stack.pop()
        if isinstance(item[0], int):
            order.append(item)
            continue
        tiles, frames = item
        if not tiles:
            continue
        frame = frames[rng.randrange(len(frames))]
        smaller, bigger, partner = [], [], 0
        for tile in tiles:
            way = ask(tile, frame)
            if way < 0:
                smaller.append(tile)
            elif way > 0:
                bigger.append(tile)
            else:
                partner = tile
        low, high = [], []
        for other in frames:
            if other == frame:
                continue
            if ask(partner, other) > 0:
                low.append(other)
            else:
                high.append(other)
        stack.append((bigger, high))
        stack.append((partner, frame))
        stack.append((smaller, low))
    return order[k - 1]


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


import random
import sys

main()
