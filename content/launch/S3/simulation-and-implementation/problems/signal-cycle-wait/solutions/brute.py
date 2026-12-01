import sys

# Plainly correct: find the cycle that holds t, write its 3 phases as explicit ranges of
# seconds, and look up the colour. On red or yellow, wait until the next cycle starts.
data = sys.stdin.read().split()
g, y, r, q = int(data[0]), int(data[1]), int(data[2]), int(data[3])
cycle = g + y + r
out = []
for j in range(q):
    t = int(data[4 + j])
    start = (t // cycle) * cycle
    phases = [("green", start, start + g), ("yellow", start + g, start + g + y), ("red", start + g + y, start + cycle)]
    colour = [name for name, lo, hi in phases if lo <= t < hi][0]
    out.append(0 if colour == "green" else start + cycle - t)
print("\n".join(map(str, out)))
