import sys

# Bug: sorts the taken lockers but keeps the repeats. A locker written twice in the register is
# counted as 2 taken lockers, so the free count d[i] - 1 - i is too small after it.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
d = sorted(int(x) for x in data[2:2 + n])
m = len(d)
out = []
for j in range(q):
    k = int(data[2 + n + j])
    lo, hi, pos = 0, m - 1, m
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if d[mid] - 1 - mid >= k:
            pos = mid
            hi = mid - 1
        else:
            lo = mid + 1
    out.append(k + pos)
print("\n".join(map(str, out)))
