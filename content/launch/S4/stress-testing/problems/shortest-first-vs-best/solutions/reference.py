import sys
from bisect import bisect_left


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    slots = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    # Raju's rule: the shortest slot first (ties: the earlier start), taken if it is still free.
    # starts / ends hold the taken slots, sorted by start; they never overlap each other.
    starts, ends = [], []
    g = 0
    for l, r in sorted(slots, key=lambda s: (s[1] - s[0], s[0])):
        k = bisect_left(starts, r)   # starts[0..k-1] are the taken slots that start before r
        if k > 0 and ends[k - 1] > l:
            continue   # viz: skip
        starts.insert(k, l)
        ends.insert(k, r)
        g += 1   # viz: take
    # The true maximum: by end time, take every slot that starts at or after the last end.
    best = 0
    last = 0
    for l, r in sorted(slots, key=lambda s: s[1]):
        if l >= last:
            best += 1
            last = r   # viz: best
    sys.stdout.write("%d %d\n%s\n" % (g, best, "YES" if g == best else "NO"))


main()
