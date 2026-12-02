import sys
from functools import lru_cache

# Plainly correct for small counts: try every final count 0..cnt for every colour, with the rule that
# no 2 colours left on display share a count. A memo on (colour index, set of counts used) keeps it fast
# enough when the counts are small. Answer = kites bought - most kites that can stay.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for case in range(t):
    s = data[1 + case]
    counts = [s.count(ch) for ch in set(s)]

    @lru_cache(maxsize=None)
    def best(i, mask):
        if i == len(counts):
            return 0
        res = best(i + 1, mask)  # the colour leaves the display
        for v in range(1, counts[i] + 1):
            if not mask >> v & 1:
                res = max(res, v + best(i + 1, mask | (1 << v)))
        return res

    out.append(str(len(s) - best(0, 0)))
print("\n".join(out))
