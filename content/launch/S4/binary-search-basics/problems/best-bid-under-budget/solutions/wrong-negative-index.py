import sys
from bisect import bisect_right

# Bug: bisect_right(a, x) - 1 is the index of the costliest affordable price, but when every price is above the purse
# it is -1, and a[-1] in Python is the LAST price, not "no answer". The -1 case is never checked.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
out = []
for k in range(q):
    x = int(data[2 + n + k])
    i = bisect_right(a, x) - 1
    out.append(str(a[i]))
sys.stdout.write("\n".join(out) + "\n")
