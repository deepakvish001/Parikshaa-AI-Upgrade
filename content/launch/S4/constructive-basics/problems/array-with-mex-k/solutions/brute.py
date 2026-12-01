import sys
from itertools import product

# Plainly correct for small n: try every array of n values from 0..n + 1 and print the first whose
# MEX is k. If MEX = k is possible at all, then k <= n and 0..k - 1 plus copies of k + 1 is such an
# array, and it uses only values up to n + 1, so this range is enough. Otherwise print -1.


def mex(a):
    s = set(a)
    m = 0
    while m in s:
        m += 1
    return m


data = sys.stdin.read().split()
t = int(data[0])
res = []
for tc in range(t):
    n, k = int(data[1 + 2 * tc]), int(data[2 + 2 * tc])
    found = None
    for a in product(range(n + 2), repeat=n):
        if mex(a) == k:
            found = a
            break
    res.append(" ".join(map(str, found)) if found else "-1")
print("\n".join(res))
