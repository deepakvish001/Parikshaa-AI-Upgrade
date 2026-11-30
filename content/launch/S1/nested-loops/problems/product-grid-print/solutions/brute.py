# No multiplication at all: row i starts at i and adds i for each next column
# (i, i + i, i + i + i, ...), the way a child writes a times table by counting on.
import sys

n, m = (int(x) for x in sys.stdin.read().split()[:2])
rows = []
for i in range(1, n + 1):
    value = 0
    parts = []
    for _ in range(m):
        value = value + i
        parts.append(str(value))
    rows.append(" ".join(parts))
sys.stdout.write("\n".join(rows) + "\n")
