import sys

# Mistake: compares with the first number instead of the last one: first true of a[mid] < a[0], with the
# "not found" default n. That is right when the chart was turned, but a chart that was never turned has no number
# below a[0], so it prints n instead of 0.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(v) for v in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    ans = n
    lo, hi = 0, n - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] < a[0]:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    out.append(str(ans))
print("\n".join(out))
