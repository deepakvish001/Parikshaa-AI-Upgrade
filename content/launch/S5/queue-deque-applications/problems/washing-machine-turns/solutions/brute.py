# A different way to the same answers, with no simulation at all.
# Student i needs r_i = ceil(p_i / s) turns and finishes in round r_i. At that moment every student j <= i
# has used min(p_j, r_i * s) minutes and every student j > i has used min(p_j, (r_i - 1) * s) minutes.
# The finish time is the sum of all of that. O(n^2).
import sys

data = sys.stdin.read().split()
n, s = int(data[0]), int(data[1])
p = [int(x) for x in data[2:2 + n]]
out = []
for i in range(n):
    r = (p[i] + s - 1) // s
    total = 0
    for j in range(n):
        total += min(p[j], r * s) if j <= i else min(p[j], (r - 1) * s)
    out.append(str(total))
print("\n".join(out))
