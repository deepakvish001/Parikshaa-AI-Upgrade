import sys


def seen_twice(cameras):
    ys = sorted({v for r in cameras for v in (r[1], r[3])})
    place = {v: i for i, v in enumerate(ys)}
    events = []
    for x1, y1, x2, y2 in cameras:
        events.append((x1, place[y1], place[y2], 1))
        events.append((x2, place[y1], place[y2], -1))
    events.sort()
    size = 4 * len(ys)
    cover, one, two = [0] * size, [0] * size, [0] * size

    def change(node, lo, hi, a, b, v):
        if a <= lo and hi <= b:
            cover[node] += v
        else:
            mid = (lo + hi) // 2
            if a < mid:
                change(2 * node, lo, mid, a, b, v)
            if b > mid:
                change(2 * node + 1, mid, hi, a, b, v)
        full = ys[hi] - ys[lo]
        leaf = hi - lo == 1
        left = 2 * node
        have = cover[node]
        if have >= 2:
            one[node] = two[node] = full
        elif have == 1:
            one[node] = full
            two[node] = 0 if leaf else one[left] + one[left + 1]
        else:
            one[node] = 0 if leaf else one[left] + one[left + 1]
            two[node] = 0 if leaf else two[left] + two[left + 1]

    area = 0
    prev = events[0][0]
    live = []
    for x, a, b, v in events:
        ends = sorted([(p, 1) for p, q in live] + [(q, -1) for p, q in live])
        deep, last, length = 0, 0, 0
        for y, step in ends:
            if deep >= 2:
                length += ys[y] - ys[last]
            deep += step
            last = y
        area += length * (x - prev)
        prev = x
        if v == 1:
            live.append((a, b))
        else:
            live.remove((a, b))
    return area


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(seen_twice([d[1 + 4 * i: 5 + 4 * i] for i in range(d[0])]))


main()
