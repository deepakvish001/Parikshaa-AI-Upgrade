import sys
from bisect import bisect_left, bisect_right, insort


def closed_plots(x1, y1, x2, y2):
    # Return the number of closed plots.
    n = len(x1)
    events = []
    for i in range(n):
        if y1[i] == y2[i]:
            events.append((min(x1[i], x2[i]), 0, i))
            events.append((max(x1[i], x2[i]), 2, i))
        else:
            events.append((x1[i], 1, i))
    events.sort()
    parent = list(range(n))

    def root(a):
        while parent[a] != a:
            parent[a] = parent[parent[a]]
            a = parent[a]
        return a

    active, loose, owner = [], [], {}
    meetings = unions = 0

    def join(a, b):
        nonlocal unions
        a, b = root(a), root(b)
        if a != b:
            parent[a] = b
            unions += 1

    def loosen(y):
        k = bisect_left(loose, y)
        if k == len(loose) or loose[k] != y:
            loose.insert(k, y)

    for x, kind, i in events:
        if kind == 0:
            y = y1[i]
            owner[y] = i
            at = bisect_left(active, y)
            active.insert(at, y)
            loosen(y)
            if at:
                loosen(active[at - 1])
        elif kind == 2:
            y = y1[i]
            at = bisect_left(active, y)
            del active[at]
            k = bisect_left(loose, y)
            if k < len(loose) and loose[k] == y:
                del loose[k]
                if at:
                    loosen(active[at - 1])
        else:
            lo = bisect_left(active, min(y1[i], y2[i]))
            hi = bisect_right(active, max(y1[i], y2[i]))
            if hi > lo:
                meetings += hi - lo
                join(i, owner[active[lo]])
                k = bisect_left(loose, active[lo])
                while k < len(loose) and loose[k] < active[hi - 1]:
                    y = loose.pop(k)
                    join(owner[y], owner[active[bisect_right(active, y)]])
            pass_done = meetings - unions  # viz: wall
    return max(0, meetings - n + 1)


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    print(closed_plots(data[1::4], data[2::4], data[3::4], data[4::4]))


main()
