import sys
from itertools import combinations

# Plainly correct, straight from the definitions: a block for every start, and every
# choice of m positions of a (in increasing order) for a subsequence. Exponential: tiny tests only.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    a = [int(x) for x in data[pos + 2:pos + 2 + n]]
    b = [int(x) for x in data[pos + 2 + n:pos + 2 + n + m]]
    pos += 2 + n + m
    if any(a[i:i + m] == b for i in range(n - m + 1)):
        out.append("SUBARRAY")
    elif any([a[i] for i in idx] == b for idx in combinations(range(n), m)):
        out.append("SUBSEQUENCE")
    else:
        out.append("NEITHER")
print("\n".join(out))
