import sys

# Mistake: both searches stop as soon as a[mid] == x, like the plain search. That finds *some* line of the room,
# not the first or the last one, so a room with several students gets the same middle line twice.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
out = []
for k in range(q):
    x = int(data[2 + n + k])
    first = -1
    lo, hi = 0, n - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] == x:
            first = mid
            break
        if a[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    if first == -1:
        out.append("-1 -1")
        continue
    last = -1
    lo, hi = 0, n - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] == x:
            last = mid
            break
        if a[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    out.append(f"{first + 1} {last + 1}")
print("\n".join(out))
