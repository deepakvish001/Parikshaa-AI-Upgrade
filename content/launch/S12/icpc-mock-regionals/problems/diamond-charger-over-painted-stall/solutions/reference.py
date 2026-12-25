import sys


def shared_area(cx, cy, r, x1, y1, x2, y2):
    # Return twice the area shared by the mat and the stall.
    total = 0
    for x, sx in ((x1, -1), (x2, 1)):
        for y, sy in ((y1, -1), (y2, 1)):
            dx, dy = x - cx, y - cy
            a, b = min(abs(dx), r), min(abs(dy), r)
            over = max(0, a + b - r)
            part = 2 * a * b - over * over
            sign = sx * sy * (1 if dx >= 0 else -1) * (1 if dy >= 0 else -1)
            total += sign * part  # viz: corner
    return total


def main():
    data = sys.stdin.read().split()
    for c in range(int(data[0])):
        print(shared_area(*map(int, data[1 + 7 * c:8 + 7 * c])))


main()
