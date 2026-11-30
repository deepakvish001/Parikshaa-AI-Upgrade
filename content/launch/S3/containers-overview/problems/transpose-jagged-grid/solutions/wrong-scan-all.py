import sys

# Bug: for every column it looks at every row and checks whether the row is long enough.
# That is r * c checks, not r + cells: with 50001 rows and 1 row of length 49999 it is
# about 2.5 * 10^9 checks, although there are only 10^5 cells.
data = sys.stdin.buffer.read().split()
r = int(data[0])
pos = 1
rows = []
for _ in range(r):
    length = int(data[pos])
    rows.append(data[pos + 1:pos + 1 + length])
    pos += 1 + length
c = max(len(row) for row in rows)
out = []
for j in range(c):
    line = []
    for row in rows:
        if j < len(row):
            line.append(row[j].decode())
    out.append(" ".join(line))
sys.stdout.write("\n".join(out) + "\n")
