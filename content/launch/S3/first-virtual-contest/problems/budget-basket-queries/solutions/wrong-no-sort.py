import sys
from bisect import bisect_right

# Contest mistake: forgets to sort, so it buys the items in the order of the list
# instead of the cheapest first. Its prefix sums still grow, so the search runs fine,
# but on the wrong sums.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
p = [int(x) for x in data[2:2 + n]]
pre = [0] * (n + 1)
for k in range(1, n + 1):
    pre[k] = pre[k - 1] + p[k - 1]
out = []
for j in range(q):
    out.append(str(bisect_right(pre, int(data[2 + n + j])) - 1))
sys.stdout.write("\n".join(out) + "\n")
