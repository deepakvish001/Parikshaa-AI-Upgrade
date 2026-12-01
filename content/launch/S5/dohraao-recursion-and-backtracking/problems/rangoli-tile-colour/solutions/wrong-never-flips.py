import sys


# Wrong: treats all four parts as plain copies and forgets that the bottom-right
# copy has its colours swapped. Every answer comes out "D".
def tile_colour(k, r, c):
    if k == 0:
        return "D"
    half = 1 << (k - 1)
    nr = r - half if r > half else r
    nc = c - half if c > half else c
    return tile_colour(k - 1, nr, nc)


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    k, r, c = int(data[1 + 3 * q]), int(data[2 + 3 * q]), int(data[3 + 3 * q])
    out.append(tile_colour(k, r, c))
print("\n".join(out))
