import sys
from bisect import bisect_left


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, t, q = data[:3]
    pieces = [(1, n, 0, 1)]
    done = []
    for hour in range(1, t + 1):
        l, r, v = data[3 * hour:3 * hour + 3]
        i = bisect_left(pieces, (l + 1,)) - 1
        k = i
        fresh = []
        while k < len(pieces) and pieces[k][0] <= r:
            s, e, w, since = pieces[k]
            if s < l:
                fresh.append((s, l - 1, w, since))
            if w:
                done.append((max(s, l), min(e, r), w, since, hour - 1))
            if e > r:
                back = (r + 1, e, w, since)
            else:
                back = None
            k += 1
        fresh.append((l, r, v, hour))
        if back:
            fresh.append(back)
        pieces[i:k] = fresh
    done += [(s, e, w, since, t) for s, e, w, since in pieces if w]
    base = 3 + 3 * t
    for j in range(q):
        x, y, a, b = data[base + 4 * j:base + 4 * j + 4]
        total = 0
        for s, e, w, f, g in done:
            wide = min(e, y) - max(s, x) + 1
            if wide > 0:
                long = min(g, b) - max(f, a) + 1
                if long > 0:
                    total += wide * long * w
        print(total)


main()
