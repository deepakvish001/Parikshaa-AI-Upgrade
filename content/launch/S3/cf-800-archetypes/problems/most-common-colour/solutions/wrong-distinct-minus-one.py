import sys
from collections import Counter

# WRONG: a pattern guessed from the samples: "every other colour needs 1 repaint",
# so repaints = (number of colours) - 1. It counts colours, not kites.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    cnt = Counter(data[pos + 1:pos + 1 + n])
    pos += 1 + n
    top = max(cnt.values())
    ways = sum(1 for v in cnt.values() if v == top)
    out.append(f"{len(cnt) - 1} {ways}")
sys.stdout.write("\n".join(out) + "\n")
