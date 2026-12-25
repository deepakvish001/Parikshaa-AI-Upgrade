import sys


def quiet_window(n, T, d, l, r):
    # Student i is online from minute l[i] to r[i]. Return (disturbed, start).
    starts = sorted(l)
    ends = sorted(r)
    best, at = n + 1, 0
    for s in [x + 1 for x in ends] + ([0] if not ends or ends[0] + 1 + d > T else []):
        if s + d > T:
            break
        done = bisect.bisect_left(ends, s)
        later = n - bisect.bisect_right(starts, s + d - 1)
        hit = n - done - later  # viz: try
        if hit < best:
            best, at = hit, s
    return best, at


def main():
    data = sys.stdin.read().split()
    n, T, d = int(data[0]), int(data[1]), int(data[2])
    l = [int(x) for x in data[3::2]]
    r = [int(x) for x in data[4::2]]
    print(*quiet_window(n, T, d, l, r))


import bisect

main()
