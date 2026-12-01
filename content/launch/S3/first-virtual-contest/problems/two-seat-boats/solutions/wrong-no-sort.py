import sys

# BUG: the right 2-pointer walk, but on the powers in input order. The walk is only
# right on a sorted list: here a[hi] is not the strongest rower left, and a rower may be
# sent ashore although someone strong enough is still waiting.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, s = int(data[pos]), int(data[pos + 1])
    a = [int(x) for x in data[pos + 2:pos + 2 + n]]
    pos += 2 + n
    lo, hi = 0, n - 1
    boats = 0
    while lo < hi:
        if a[lo] + a[hi] >= s:
            boats += 1
            lo += 1
            hi -= 1
        else:
            lo += 1
    out.append(str(boats))
print("\n".join(out))
