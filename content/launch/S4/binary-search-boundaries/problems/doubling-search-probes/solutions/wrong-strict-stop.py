import sys

# Mistake: the doubling stops only on a number strictly above x (a[p] > x). When x itself sits on a line 1, 2, 4,
# ..., the doubling jumps past it, and the gap it then searches no longer holds x, so it prints -1.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
out = []
for k in range(q):
    x = int(data[2 + n + k])
    looks = 0
    p = 1
    while p <= n:
        looks += 1
        if a[p - 1] > x:
            break
        p *= 2
    lo, hi = p // 2 + 1, min(p, n)
    pos = -1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        looks += 1
        if a[mid - 1] == x:
            pos = mid
            break
        if a[mid - 1] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    out.append(f"{pos} {looks}")
print("\n".join(out))
