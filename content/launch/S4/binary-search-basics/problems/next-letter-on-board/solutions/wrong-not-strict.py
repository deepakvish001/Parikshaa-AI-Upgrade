import sys

# Mistake: searches for the first label that is >= the query letter (lower bound) instead of >.
# When the query letter itself is on a rack, it prints that same letter.
data = sys.stdin.read().split()
n, s, t = int(data[0]), data[2], data[3]
out = []
for c in t:
    lo, hi = 0, n - 1
    idx = -1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if s[mid] >= c:
            idx = mid
            hi = mid - 1
        else:
            lo = mid + 1
    out.append(s[idx] if idx != -1 else s[0])
print("".join(out))
