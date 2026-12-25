import sys


def best_view(c, d, snakes):
    # (c, d) gives the width of the view; snakes: (x1, y1, x2, y2). Return the largest count.
    wide = 1 << 100

    def key(x, y, turn):
        # an integer that grows with the angle, exact for our coordinates
        half = 0
        if y < 0 or (y == 0 and x < 0):
            half, x, y = 1, -x, -y
        part = 0 if y == 0 else (wide >> 1) + (-x << 60) // y
        return (2 * turn + half) * wide + part

    arcs = []
    for x1, y1, x2, y2 in snakes:
        if x1 * y2 - y1 * x2 < 0:
            x1, y1, x2, y2 = x2, y2, x1, y1
        start = key(x1, y1, 0)
        stop = key(x2, y2, 0)
        if stop < start:
            stop += 2 * wide
        far = key(x1 * c - y1 * d, x1 * d + y1 * c, 0)
        if far < start:
            far += 2 * wide
        arcs.append((start, stop, far))
    n = len(arcs)
    begins = [a[0] for a in arcs] + [a[0] + 8 * wide for a in arcs]
    ends = [a[1] for a in arcs] + [a[1] + 8 * wide for a in arcs]
    by_start = sorted(range(2 * n), key=begins.__getitem__)
    by_end = sorted(range(2 * n), key=ends.__getitem__)
    state = [0] * (2 * n)
    best = seen = gone = come = 0
    for i in sorted(range(n), key=begins.__getitem__):
        start, far = arcs[i][0], arcs[i][2]
        while gone < 2 * n and begins[by_start[gone]] < start:
            j = by_start[gone]
            if state[j] == 1:
                seen -= 1
            state[j] = 2
            gone += 1
        while come < 2 * n and ends[by_end[come]] <= far:
            j = by_end[come]
            if state[j] == 0:
                state[j] = 1
                seen += 1
            come += 1
        best = max(best, seen)  # viz: view
    return best


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, c, d = data[:3]
    snakes = [data[3 + 4 * i:7 + 4 * i] for i in range(n)]
    print(best_view(c, d, snakes))


main()
