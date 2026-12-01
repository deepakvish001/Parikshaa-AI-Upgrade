import sys

# Mistake: on a tie it compares with < instead of <=, so the stop on the right (the larger position) wins.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
out = []
for p in map(int, data[2 + n:2 + n + q]):
    lo, hi, i = 0, n - 1, n
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] >= p:
            i = mid
            hi = mid - 1
        else:
            lo = mid + 1
    if i == n or (i > 0 and p - a[i - 1] < a[i] - p):
        out.append(a[i - 1])
    else:
        out.append(a[i])
sys.stdout.write("\n".join(map(str, out)) + "\n")
