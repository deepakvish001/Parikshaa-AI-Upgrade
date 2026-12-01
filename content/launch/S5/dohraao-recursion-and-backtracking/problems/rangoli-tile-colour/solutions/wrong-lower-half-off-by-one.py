import sys


# Wrong: uses r >= half for "in the second half". Row half is the last row of the
# first half, so it is moved to row 0, which is not a row at all; the colours of
# the middle rows and columns come out wrong.
def tile_colour(k, r, c):
    if k == 0:
        return "D"
    half = 1 << (k - 1)
    flip = r >= half and c >= half
    nr = r - half if r >= half else r
    nc = c - half if c >= half else c
    inner = tile_colour(k - 1, nr, nc)
    if flip:
        return "L" if inner == "D" else "D"
    return inner


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    k, r, c = int(data[1 + 3 * q]), int(data[2 + 3 * q]), int(data[3 + 3 * q])
    out.append(tile_colour(k, r, c))
print("\n".join(out))
