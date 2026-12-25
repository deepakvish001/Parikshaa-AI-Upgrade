import sys


def angle_key(u, v):
    part = u / (abs(u) + abs(v))
    if v > 0 or (v == 0 and u < 0):
        return 1 - part
    return 3 + part


def best_view(points):
    # points is a list of (x, y, w). Return the largest total seen.
    current = 0
    events = []
    for x, y, w in points:
        if x > 0 or (x == 0 and y > 0):
            current += w
        events.append((angle_key(y, -x), 1, w))
        events.append((angle_key(-y, x), 0, -w))
    events.sort()
    best = None
    for i, (angle, entering, change) in enumerate(events):
        current += change  # viz: turn
        last = i + 1 == len(events) or events[i + 1][:2] != (angle, entering)
        if last and (best is None or current > best):
            best = current
    return best


def main():
    data = sys.stdin.read().split()
    values = [int(v) for v in data[1:]]
    points = [(values[i], values[i + 1], values[i + 2]) for i in range(0, len(values), 3)]
    print(best_view(points))


main()
