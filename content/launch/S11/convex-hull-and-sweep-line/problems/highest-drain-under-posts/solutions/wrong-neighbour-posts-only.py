import sys
from bisect import bisect_right


def drain_heights(xs, ys, asks):
    # Return a list with the greatest height at each X.
    low = []
    for x, y in sorted(zip(xs, ys)):
        if low and low[-1][0] == x:
            continue
        while len(low) >= len(xs) + 2:
            (ax, ay), (bx, by) = low[-2], low[-1]
            if (bx - ax) * (y - ay) - (by - ay) * (x - ax) > 0:
                break
            low.pop()
        low.append((x, y))  # viz: post
    px = [p[0] for p in low]
    heights = []
    for X in asks:
        i = bisect_right(px, X) - 1
        ax, ay = low[i]
        h = float(ay)
        if ax != X:
            bx, by = low[i + 1]
            h = ay + (by - ay) * (X - ax) / (bx - ax)
        heights.append(h)  # viz: ask
    return heights


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    xs = [int(v) for v in data[2:2 + 2 * n:2]]
    ys = [int(v) for v in data[3:2 + 2 * n:2]]
    asks = [int(v) for v in data[2 + 2 * n:]]
    for h in drain_heights(xs, ys, asks):
        print("%.9f" % h)


main()
