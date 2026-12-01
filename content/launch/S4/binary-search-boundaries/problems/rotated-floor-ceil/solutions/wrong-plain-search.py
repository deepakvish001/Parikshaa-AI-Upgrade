import sys

# Bug: treats the turned list as if it were sorted and runs the last-true / first-true searches over the
# whole list. On a turned stand the test a[mid] <= x is not false-then-true, so the searches land in the
# wrong run and miss the answer.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
out = []
for t in range(q):
    x = int(data[2 + n + t])
    lo, hi, f = 0, n - 1, -1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] <= x:
            f = mid
            lo = mid + 1
        else:
            hi = mid - 1
    lo, hi, c = 0, n - 1, -1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] >= x:
            c = mid
            hi = mid - 1
        else:
            lo = mid + 1
    out.append(f"{a[f] if f >= 0 else -1} {a[c] if c >= 0 else -1}")
sys.stdout.write("\n".join(out) + "\n")
