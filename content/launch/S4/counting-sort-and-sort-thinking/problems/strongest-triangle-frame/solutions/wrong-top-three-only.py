import bisect
import sys

# Bug: for each customer it tries only the 3 longest sticks that fit. When those 3 do not make a
# frame it prints 0, but 3 shorter neighbours lower down may still make one.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = sorted(int(t) for t in data[2:2 + n])
out = []
for k in range(q):
    x = int(data[2 + n + k])
    m = bisect.bisect_right(a, x)
    if m >= 3 and a[m - 3] + a[m - 2] > a[m - 1]:
        out.append(a[m - 3] + a[m - 2] + a[m - 1])
    else:
        out.append(0)
sys.stdout.write("\n".join(map(str, out)) + "\n")
