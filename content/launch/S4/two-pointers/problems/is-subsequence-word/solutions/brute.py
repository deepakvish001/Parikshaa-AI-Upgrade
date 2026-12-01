import sys
from functools import lru_cache

# Plainly correct, by the definition: p can be made from s if p is empty, or if the first
# letter of p is found at some place in s and the rest of p can be made from what follows.
# Tries every place (with memo), so it is slow but simple. Only for small tests.
sys.setrecursionlimit(10000)
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    s, p = data[1 + 2 * k], data[2 + 2 * k]

    @lru_cache(maxsize=None)
    def can(a, b):
        if b == len(p):
            return True
        for x in range(a, len(s)):
            if s[x] == p[b] and can(x + 1, b + 1):
                return True
        return False

    out.append("YES" if can(0, 0) else "NO")
print("\n".join(out))
