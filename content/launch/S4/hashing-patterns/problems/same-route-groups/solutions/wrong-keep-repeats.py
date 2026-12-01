import sys

# Bug: sorts the stops but keeps the repeats, so "5 5 9" and "5 9" get different keys although
# both commuters use the same 2 stops.
data = sys.stdin.buffer.read().split()
n = int(data[0])
groups = {}
best = 0
pos = 1
for _ in range(n):
    k = int(data[pos])
    stops = [int(x) for x in data[pos + 1:pos + 1 + k]]
    pos += 1 + k
    key = " ".join(map(str, sorted(stops)))
    groups[key] = groups.get(key, 0) + 1
    best = max(best, groups[key])
print(len(groups), best)
