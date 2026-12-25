import sys


def normal(x, y):
    k = len(x)
    keep = []
    for i in range(k):
        j = (i + 1) % k
        turn = (x[i] - x[i - 1]) * (y[j] - y[i - 1]) - (y[i] - y[i - 1]) * (x[j] - x[i - 1])
        if turn != 0:
            keep.append((x[i], y[i]))  # viz: corner
    area = 0
    for i in range(len(keep)):
        px, py = keep[i - 1]
        qx, qy = keep[i]
        area += px * qy - py * qx
    if area < 0:
        keep.reverse()
    first = keep.index(min(keep))
    return keep[first:] + keep[:first]


def same_land(ax, ay, bx, by):
    # The two lists of posts. Return True if they describe the same plot.
    return sorted(normal(ax, ay)) == sorted(normal(bx, by))


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    at = 1 + 2 * n
    m = data[at]
    end = at + 1 + 2 * m
    same = same_land(data[1:at:2], data[2:at + 1:2], data[at + 1:end:2], data[at + 2:end + 1:2])
    print("YES" if same else "NO")


main()
