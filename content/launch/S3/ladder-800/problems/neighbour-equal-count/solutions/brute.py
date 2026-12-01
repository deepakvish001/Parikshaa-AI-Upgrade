import sys
from itertools import combinations

# Plainly correct, and not the greedy walk.
# A set C of flags to repaint works exactly when no 2 neighbouring flags are both kept
# (not in C) and equal: repainted flags can always get a colour unlike both neighbours,
# because there are 26 colours. Short lines: try every set C, smallest first.
# Long lines: dp over the flags with the state "was the previous flag kept?".
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
lines = []
for _ in range(t):
    n = int(data[pos])
    s = data[pos + 1]
    pos += 2
    if n <= 12:
        best = None
        for k in range(n + 1):
            for c in combinations(range(n), k):
                cs = set(c)
                if all(not (i - 1 not in cs and i not in cs and s[i] == s[i - 1]) for i in range(1, n)):
                    best = k
                    break
            if best is not None:
                break
    else:
        INF = float("inf")
        keep, change = 0, 1          # flag 0 kept / repainted
        for i in range(1, n):
            nk = min(change, keep if s[i] != s[i - 1] else INF)
            nc = min(keep, change) + 1
            keep, change = nk, nc
        best = min(keep, change)
    lines.append(str(best))
print("\n".join(lines))
