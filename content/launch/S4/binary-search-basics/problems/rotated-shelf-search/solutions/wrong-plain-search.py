import sys
from bisect import bisect_left

# Bug: forgets that the sheet is turned and runs a plain lower-bound search on it as if it were sorted.
# The halving then throws away the half that holds the number.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
out = []
for t in range(q):
    x = int(data[2 + n + t])
    i = bisect_left(a, x)
    out.append(i + 1 if i < n and a[i] == x else -1)
sys.stdout.write("\n".join(map(str, out)) + "\n")
