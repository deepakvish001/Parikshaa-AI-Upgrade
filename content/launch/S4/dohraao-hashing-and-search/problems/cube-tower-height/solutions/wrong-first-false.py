import sys

# Mistake: the search is right, but it prints lo at the end. When the loop stops, lo is the first k
# that does NOT fit, 1 more than the answer.
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for qi in range(q):
    n = int(data[1 + qi])
    lo, hi = 1, min(n, 2000000)
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        t = mid * (mid + 1) // 2
        if t <= n // t:
            lo = mid + 1
        else:
            hi = mid - 1
    out.append(lo)
print("\n".join(map(str, out)))
