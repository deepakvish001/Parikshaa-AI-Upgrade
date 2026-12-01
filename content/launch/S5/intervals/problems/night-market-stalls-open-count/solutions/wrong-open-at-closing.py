import sys
from bisect import bisect_left, bisect_right


# Wrong: counts as closed only the stalls with r < p (bisect_left on the ends), so a stall
# is still counted at the very moment r when it has already closed.
def stalls_open(stalls, moments):
    starts = sorted(l for l, r in stalls)
    ends = sorted(r for l, r in stalls)
    return [bisect_right(starts, p) - bisect_left(ends, p) for p in moments]


data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
stalls = [(int(data[2 + 2 * k]), int(data[3 + 2 * k])) for k in range(n)]
moments = [int(x) for x in data[2 + 2 * n:2 + 2 * n + q]]
print("\n".join(map(str, stalls_open(stalls, moments))))
