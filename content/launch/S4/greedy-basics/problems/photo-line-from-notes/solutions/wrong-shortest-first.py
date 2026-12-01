import sys

# Bug (a tempting wrong greedy): places the SHORTEST person first and inserts each person at
# index k. A taller person inserted later in front of a shorter one changes the shorter one's
# count, so the notes no longer hold (heights 1450 then 1610, both with count 0, come out
# in the wrong order).
data = sys.stdin.buffer.read().split()
n = int(data[0])
h = [int(data[1 + 2 * p]) for p in range(n)]
k = [int(data[2 + 2 * p]) for p in range(n)]
order = sorted(range(n), key=lambda p: (h[p], k[p]))
line = []
for p in order:
    line.insert(min(k[p], len(line)), p + 1)
print(" ".join(map(str, line)))
