import sys

# Bug: adds 1 only after a look that does not find x, so the look that finds it is never counted.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
out = []
for k in range(q):
    x = int(data[2 + n + k])
    lo, hi = 0, n - 1
    looks = 0
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] == x:
            break
        looks += 1
        if a[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    out.append(str(looks))
sys.stdout.write("\n".join(out) + "\n")
