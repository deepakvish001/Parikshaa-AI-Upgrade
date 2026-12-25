import sys


def count_squares(x, y):
    # Corner i is at (x[i], y[i]). Return the number of squares.
    n = len(x)
    area = sum(x[i - 1] * y[i] - y[i - 1] * x[i] for i in range(n))
    return abs(area) // 2
    if area < 0:
        x, y = x[::-1], y[::-1]
    left = min(x)
    width = max(x) - left
    floor = [0] * (width + 1)
    roof = [0] * (width + 1)
    for i in range(n):
        ax, ay, bx, by = x[i - 1], y[i - 1], x[i], y[i]
        if bx > ax:
            for a in range(ax, bx + 1):
                floor[a - left] = -((-(ay * (bx - ax) + (by - ay) * (a - ax))) // (bx - ax))
        elif bx < ax:
            for a in range(bx, ax + 1):
                roof[a - left] = (by * (ax - bx) + (ay - by) * (a - bx)) // (ax - bx)
    total = 0
    for a in range(width):
        low = max(floor[a], floor[a + 1])
        high = min(roof[a], roof[a + 1])
        total += max(0, high - low)  # viz: strip
    return total


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(count_squares(d[1::2], d[2::2]))


main()
