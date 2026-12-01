import sys

# Plainly correct, by a different route: the champion of a block of players is the
# winner of the match between the champions of its 2 halves. The recursion plays
# the same matches; each match is recorded under its round number (the block size).
data = sys.stdin.read().split()
k = int(data[0])
n = 2 ** k
strength = {i: int(data[i]) for i in range(1, n + 1)}
won = {}


def champion(lo, hi, depth):
    if lo == hi:
        return lo
    mid = (lo + hi) // 2
    x = champion(lo, mid, depth + 1)
    y = champion(mid + 1, hi, depth + 1)
    if strength[x] > strength[y]:
        w, l = x, y
    elif strength[y] > strength[x]:
        w, l = y, x
    else:
        w, l = max(x, y), min(x, y)
    strength[w] = strength[w] - strength[l] // 2
    won.setdefault(k - depth, []).append(w)
    return w


c = champion(1, n, 0)
print(c, strength[c])
for r in range(1, k + 1):
    print(" ".join(str(p) for p in won[r]))
