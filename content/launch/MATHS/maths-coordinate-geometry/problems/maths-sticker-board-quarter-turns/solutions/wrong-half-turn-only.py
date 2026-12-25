import sys


def stickers_needed(cx, cy, stickers):
    # stickers is a list of (x, y). Return how many to add.
    filled = {(x - cx, y - cy) for x, y in stickers}
    added = 0
    for x, y in stickers:
        dx, dy = x - cx, y - cy
        new = 0
        for _ in range(1):
            dx, dy = -dx, -dy
            if (dx, dy) not in filled:
                filled.add((dx, dy))
                new += 1
        added += new  # viz: turn
    return added


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, cx, cy = data[:3]
    stickers = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    print(stickers_needed(cx, cy, stickers))


main()
