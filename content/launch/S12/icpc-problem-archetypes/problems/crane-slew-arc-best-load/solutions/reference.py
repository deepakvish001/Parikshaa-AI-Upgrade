import sys


def best_swing(a, b, xs, ys, ws):
    def key(x, y):
        if y == 0:
            return (0 if x > 0 else 1, -float("inf"))
        return (0 if y > 0 else 1, -x / y)

    limit = key(a, b)
    events = []
    total = 0
    for x, y, w in zip(xs, ys, ws):
        own = key(x, y)
        events.append((key(x * a + y * b, y * a - x * b), 0, w))
        events.append((own, 1, -w))
        if own < limit:
            total += w
    events.sort()
    best = max(0, total)
    for i, (angle, kind, change) in enumerate(events):
        total += change  # viz: event
        if i + 1 == len(events) or events[i + 1][0] != angle or events[i + 1][1] != kind:
            best = max(best, total)  # viz: record
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, a, b = data[:3]
    end = 3 + 3 * n
    print(best_swing(a, b, data[3:end:3], data[4:end:3], data[5:end:3]))


main()
