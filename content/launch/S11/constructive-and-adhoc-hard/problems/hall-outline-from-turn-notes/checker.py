import sys
from bisect import bisect_left, bisect_right, insort


def simple(points):
    n = len(points)
    flat, tall, events = {}, {}, []
    for i in range(n):
        (x1, y1), (x2, y2) = points[i], points[(i + 1) % n]
        if y1 == y2:
            a, b = min(x1, x2), max(x1, x2)
            flat.setdefault(y1, []).append((a, b))
            events.append((a, 0, y1, y1))
            events.append((b, 2, y1, y1))
        else:
            a, b = min(y1, y2), max(y1, y2)
            tall.setdefault(x1, []).append((a, b))
            events.append((x1, 1, a, b))
    for lines in (flat, tall):
        for parts in lines.values():
            parts.sort()
            if any(parts[i][0] <= parts[i - 1][1] for i in range(1, len(parts))):
                return False
    events.sort()
    active = []
    met = 0
    for _, kind, a, b in events:
        if kind == 0:
            insort(active, a)
        elif kind == 2:
            active.pop(bisect_left(active, a))
        else:
            met += bisect_right(active, b) - bisect_left(active, a)
            if met > n:
                return False
    return met == n


def main():
    given = open(sys.argv[1]).read().split()
    want = open(sys.argv[2]).read().split()
    try:
        said = [int(v) for v in open(sys.argv[3]).read().split()]
    except ValueError:
        return "the output must hold integers only"
    at = 0
    pos = 0
    for case in range(int(given[0])):
        s = given[1 + case]
        n = len(s)
        if want[at] == "-1":
            at += 1
            if pos >= len(said) or said[pos] != -1:
                return "case %d: no hall exists, so -1 is expected" % (case + 1)
            pos += 1
            continue
        at += 2 * n
        if pos < len(said) and said[pos] == -1 and (pos + 1 == len(said) or len(said) - pos < 2 * n):
            return "case %d: a hall exists" % (case + 1)
        values = said[pos:pos + 2 * n]
        pos += 2 * n
        if len(values) != 2 * n or any(abs(v) > 10 ** 9 for v in values):
            return "case %d: need n corners with coordinates within 10^9" % (case + 1)
        points = list(zip(values[::2], values[1::2]))
        for i in range(n):
            (ax, ay), (bx, by), (cx, cy) = points[i - 1], points[i], points[(i + 1) % n]
            if (ax == bx) == (ay == by) or (bx == cx) == (by == cy):
                return "case %d: every wall must be parallel to an axis and not empty" % (case + 1)
            turn = (bx - ax) * (cy - by) - (by - ay) * (cx - bx)
            if turn == 0 or (turn > 0) != (s[i] == "L"):
                return "case %d: wrong turn at corner %d" % (case + 1, i + 1)
        if not simple(points):
            return "case %d: the walls cross or touch" % (case + 1)
    if pos != len(said):
        return "extra output"
    return None


reason = main()
if reason:
    print(reason)
    sys.exit(1)
