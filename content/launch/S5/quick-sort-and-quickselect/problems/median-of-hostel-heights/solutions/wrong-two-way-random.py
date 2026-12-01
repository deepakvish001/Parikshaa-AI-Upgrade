import random
import sys

# Wrong (too slow): a random pivot but only TWO parts, "< v" and ">= v", with the pivot's own
# position found Lomuto style. When every height is the same, nothing is smaller than the pivot,
# so each round removes one height: about 3n^2 / 8 steps to reach the middle.
rng = random.Random(5)


def lower_median(a):
    idx = (len(a) - 1) // 2
    lo, hi = 0, len(a) - 1
    while lo < hi:
        r = rng.randint(lo, hi)
        a[r], a[hi] = a[hi], a[r]
        pivot = a[hi]
        i = lo
        for j in range(lo, hi):
            if a[j] < pivot:
                a[i], a[j] = a[j], a[i]
                i += 1
        a[i], a[hi] = a[hi], a[i]
        if i == idx:
            return a[i]
        if idx < i:
            hi = i - 1
        else:
            lo = i + 1
    return a[idx]


data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, d = int(data[pos]), int(data[pos + 1])
    pos += 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    m = lower_median(a)
    out.append(f"{m} {sum(1 for h in a if abs(h - m) <= d)}")
sys.stdout.write("\n".join(out) + "\n")
