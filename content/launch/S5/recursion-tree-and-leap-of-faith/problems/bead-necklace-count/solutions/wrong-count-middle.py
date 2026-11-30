import sys

sys.setrecursionlimit(10000)


# Wrong: counts the middle bead as R. Past the middle it adds 1 for the bead at 2^(k - 1),
# but the rule puts a G there on every level.
def red_prefix(k, p):
    if k == 1:
        return p
    mid = 1 << (k - 1)
    if p < mid:
        return red_prefix(k - 1, p)
    q = p - mid
    return q + 1 + red_prefix(k - 1, (1 << k) - 1 - p)


data = sys.stdin.read().split()
t = int(data[0])
out = []
for i in range(t):
    out.append(str(red_prefix(int(data[1 + 2 * i]), int(data[2 + 2 * i]))))
print("\n".join(out))
