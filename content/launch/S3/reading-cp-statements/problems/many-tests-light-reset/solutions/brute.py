import sys

# Plainly correct: for every bus, a fresh dictionary of counts, then the stop
# code with the largest count, the smaller code on a tie. Nothing is shared
# between buses, so nothing needs a reset.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
lines = []
for _ in range(t):
    n = int(data[pos])
    vals = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    counts = {}
    for x in vals:
        counts[x] = counts.get(x, 0) + 1
    best_v = None
    for v in counts:
        if best_v is None or counts[v] > counts[best_v] or (counts[v] == counts[best_v] and v < best_v):
            best_v = v
    lines.append(f"{best_v} {counts[best_v]}")
print("\n".join(lines))
