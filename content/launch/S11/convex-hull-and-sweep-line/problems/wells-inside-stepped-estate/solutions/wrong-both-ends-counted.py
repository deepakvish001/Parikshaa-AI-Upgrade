import sys
from bisect import bisect_left, bisect_right


def place_wells(xs, ys, wx, wy):
    # Return 2 (inside), 1 (on the wall) or 0 (outside) for each well.
    n = len(xs)
    across, along = {}, {}
    events = []
    for i in range(n):
        ax, ay, bx, by = xs[i - 1], ys[i - 1], xs[i], ys[i]
        if ay == by:
            lo, hi = min(ax, bx), max(ax, bx)
            across.setdefault(ay, []).append((lo, hi))
            events.append((lo, ay, 1))
            events.append((hi, ay, -1))
        else:
            along.setdefault(ax, []).append((min(ay, by), max(ay, by)))
    for lines in (across, along):
        for spans in lines.values():
            spans.sort()

    def touches(spans, v):
        k = bisect_right(spans, (v, 1 << 40)) - 1
        return k >= 0 and v <= spans[k][1]

    events.sort()
    levels = sorted(across)
    size = len(levels)
    tree = [0] * (size + 1)
    total = 0
    done = 0
    result = [0] * len(wx)
    for w in sorted(range(len(wx)), key=lambda k: wx[k]):
        x, y = wx[w], wy[w]
        while done < len(events) and (events[done][0] < x or (events[done][0] == x and events[done][2] == 1)):
            at = bisect_left(levels, events[done][1]) + 1
            total += events[done][2]
            while at <= size:
                tree[at] += events[done][2]
                at += at & -at
            done += 1
        if touches(across.get(y, []), x) or touches(along.get(x, []), y):
            result[w] = 1
            continue
        at = bisect_right(levels, y)
        below = 0
        while at:
            below += tree[at]
            at -= at & -at
        result[w] = 2 if (total - below) % 2 else 0  # viz: well
    return result


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = [int(v) for v in data[2:]]
    xs, ys = nums[0:2 * n:2], nums[1:2 * n:2]
    wx, wy = nums[2 * n::2], nums[2 * n + 1::2]
    words = ("OUT", "ON", "IN")
    print("\n".join(words[v] for v in place_wells(xs, ys, wx, wy)))


main()
