import sys

# Brute force: build the whole pattern from the rule and read the tile. Only for small k.


def build(k):
    if k == 0:
        return [["D"]]
    small = build(k - 1)
    swapped = [["L" if x == "D" else "D" for x in row] for row in small]
    top = [row + row for row in small]
    bottom = [small[i] + swapped[i] for i in range(len(small))]
    return top + bottom


data = sys.stdin.read().split()
t = int(data[0])
qs = [(int(data[1 + 3 * q]), int(data[2 + 3 * q]), int(data[3 + 3 * q])) for q in range(t)]
grid = build(max(k for k, r, c in qs))
out = []
for k, r, c in qs:
    # The pattern of level k is the top-left corner of every bigger pattern.
    out.append(grid[r - 1][c - 1])
print("\n".join(out))
