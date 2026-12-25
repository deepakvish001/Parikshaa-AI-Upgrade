import sys
from bisect import bisect_left, bisect_right


def drop_boxes(events):
    # events: (1, x, w) or (2, a, b). Return a list of (point, cost) for the events of type 2.
    points = sorted({a for t, a, b in events if t == 1})
    m = len(points)
    top = 1
    while top * 2 <= m:
        top *= 2
    num = [0] * (m + 1)
    dist = [0] * (m + 1)
    total = whole = 0
    replies = []
    for t, a, b in events:
        if t == 1:
            i = bisect_left(points, a) + 1
            total += b  # viz: move
            whole += a * b
            while i <= m:
                num[i] += b
                dist[i] += a * b
                i += i & -i
            continue
        p = a
        def upto(x):
            i, s = bisect_right(points, x), 0
            while i:
                s += num[i]
                i &= i - 1
            return s

        inside = upto(b) - upto(a - 1)
        if inside:
            need, at, step = upto(a - 1) + (inside + 1) // 2, 0, top
            while step:
                if at + step <= m and num[at + step] < need:
                    at += step
                    need -= num[at]
                step //= 2
            p = min(max(points[at], a), b)
        i, left, left_sum = bisect_right(points, p), 0, 0
        while i:
            left += num[i]
            left_sum += dist[i]
            i &= i - 1
        replies.append((p, p * left - left_sum + (whole - left_sum) - p * (total - left)))  # viz: ask
    return replies


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    events = [(next(data), next(data), next(data)) for _ in range(next(data))]
    print("\n".join(f"{p} {c}" for p, c in drop_boxes(events)))


main()
