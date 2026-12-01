import sys

# Mistake: finds one line of the room with the plain search, then walks left and right line by line to the ends of
# the block. Correct, but a room with 5 * 10^4 students asked 5 * 10^4 times costs about 2.5 * 10^9 steps.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
out = []
for k in range(q):
    x = int(data[2 + n + k])
    pos = -1
    lo, hi = 0, n - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] == x:
            pos = mid
            break
        if a[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    if pos == -1:
        out.append("-1 -1")
        continue
    first = pos
    while first > 0 and a[first - 1] == x:
        first -= 1
    last = pos
    while last < n - 1 and a[last + 1] == x:
        last += 1
    out.append(f"{first + 1} {last + 1}")
print("\n".join(out))
