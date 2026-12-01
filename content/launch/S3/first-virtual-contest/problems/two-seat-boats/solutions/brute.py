import sys
from functools import lru_cache

# Plainly correct for small days: try every way to form pairs. The first rower who is
# still free either stays ashore or rows with some other free rower.


def best(a, s):
    n = len(a)

    @lru_cache(maxsize=None)
    def go(mask):
        i = 0
        while i < n and mask >> i & 1:
            i += 1
        if i == n:
            return 0
        res = go(mask | 1 << i)  # rower i stays ashore
        for j in range(i + 1, n):
            if not mask >> j & 1 and a[i] + a[j] >= s:
                res = max(res, 1 + go(mask | 1 << i | 1 << j))
        return res

    return go(0)


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, s = int(data[pos]), int(data[pos + 1])
    a = [int(x) for x in data[pos + 2:pos + 2 + n]]
    pos += 2 + n
    out.append(str(best(a, s)))
print("\n".join(out))
