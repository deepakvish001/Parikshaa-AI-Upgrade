import sys
from bisect import bisect_left

# Brute force: every price is a possible left end lo. For each lo, the narrowest band starting there
# ends at the largest, over the shops, of the cheapest price >= lo (a binary search per shop).
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    k = int(data[pos])
    pos += 1
    shops = []
    for _ in range(k):
        m = int(data[pos])
        shops.append([int(x) for x in data[pos + 1:pos + 1 + m]])
        pos += 1 + m
    best = None
    for lo in sorted(set(p for s in shops for p in s)):
        hi = -1
        for s in shops:
            i = bisect_left(s, lo)
            if i == len(s):
                hi = None
                break
            hi = max(hi, s[i])
        if hi is None:
            continue
        w = hi - lo
        if best is None or w < best[0]:
            best = [w, lo, hi, 1]
        elif w == best[0]:
            best[3] += 1
    out.append(f"{best[1]} {best[2]} {best[3]}")
print("\n".join(out))
