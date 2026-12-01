import sys


def crowd_report(views, k):
    # views: list of (l, r); a student watches during [l, r).
    # Sweep line: +1 when someone sits down, -1 when someone leaves.
    events = []
    for l, r in views:
        events.append((l, 1))
        events.append((r, -1))
    # At the same minute (x, -1) sorts before (x, 1): a student leaving at x is gone before one arriving at x sits.
    events.sort()
    active = 0
    peak = 0
    crowded = 0
    prev = 0
    for x, d in events:
        if active >= k:
            # From prev to x the number of watchers did not change, and it was at least k.
            crowded += x - prev  # viz: crowd
        prev = x
        active += d
        if active > peak:
            peak = active  # viz: peak
    return peak, crowded


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        views = []
        for _ in range(n):
            views.append((int(data[pos]), int(data[pos + 1])))
            pos += 2
        peak, crowded = crowd_report(views, k)
        out.append(f"{peak} {crowded}")
    sys.stdout.write("\n".join(out) + "\n")


main()
