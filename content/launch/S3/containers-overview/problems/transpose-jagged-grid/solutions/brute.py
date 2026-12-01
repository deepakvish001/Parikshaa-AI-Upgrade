import sys

# Plainly correct: pad every row with None up to the longest length, so the sheet becomes a
# full rectangle, then read each column top to bottom and skip the padding.
data = sys.stdin.read().split()
r = int(data[0])
pos = 1
rows = []
for _ in range(r):
    length = int(data[pos])
    rows.append(data[pos + 1:pos + 1 + length])
    pos += 1 + length
c = max(len(row) for row in rows)
box = [row + [None] * (c - len(row)) for row in rows]
lines = []
for j in range(c):
    lines.append(" ".join(box[i][j] for i in range(r) if box[i][j] is not None))
print("\n".join(lines))
