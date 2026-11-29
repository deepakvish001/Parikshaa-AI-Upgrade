import sys

# Bug: makes a new list of 10^6 + 1 zeros for every van. Each list costs about 10^6 steps,
# so 10^5 vans cost about 10^11, whatever the vans hold.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
lines = []
for _ in range(t):
    seen = [0] * 1000001
    n = int(data[pos])
    count = 0
    for x in data[pos + 1:pos + 1 + n]:
        v = int(x)
        if not seen[v]:
            seen[v] = 1
            count += 1
    pos += 1 + n
    lines.append(str(count))
sys.stdout.write("\n".join(lines) + "\n")
