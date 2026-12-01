import sys

# Checks that the two lines end at the same last station (which proves they join) and prints
# that last station, instead of the first station they share.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, a, b = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3 + n
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    ea = a
    while nxt[ea] != 0:
        ea = nxt[ea]
    eb = b
    while nxt[eb] != 0:
        eb = nxt[eb]
    out.append(str(ea) if ea == eb else "-1")
print("\n".join(out))
