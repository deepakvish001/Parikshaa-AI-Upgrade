import random
import sys

rng = random.Random(504)  # a fixed seed, so every run is the same


def lower_median(a):
    # Quickselect for the lower median: the height at 0-based index (n - 1) // 2 after sorting,
    # i.e. the k-th smallest with k = (n + 1) // 2. Random pivot value v, three parts < v, == v, > v,
    # keep only the part that holds the k-th smallest. Expected O(n), safe on sorted and equal heights.
    k = (len(a) + 1) // 2
    while True:
        v = a[rng.randrange(len(a))]
        less = [x for x in a if x < v]
        same = a.count(v)
        if k <= len(less):
            a = less  # viz: left
        elif k <= len(less) + same:
            return v  # viz: found
        else:
            k -= len(less) + same
            a = [x for x in a if x > v]  # viz: right


def count_within(a, m, d):
    # Students whose height differs from m by at most d (both ends included).
    near = 0
    for h in a:
        if abs(h - m) <= d:
            near += 1
    return near


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, d = int(data[pos]), int(data[pos + 1])
        pos += 2
        heights = [int(x) for x in data[pos:pos + n]]
        pos += n
        m = lower_median(heights)
        near = count_within(heights, m, d)
        out.append(f"{m} {near}")  # viz: near
    sys.stdout.write("\n".join(out) + "\n")


main()
