import sys

# Brute force: decide every cell on its own. A cell on the first or last row,
# or in the first or last column, is '#'; every other cell is '.'.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    w, h = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    for r in range(h):
        line = ""
        for c in range(w):
            if r == 0 or r == h - 1 or c == 0 or c == w - 1:
                line += "#"
            else:
                line += "."
        out.append(line)
print("\n".join(out))
