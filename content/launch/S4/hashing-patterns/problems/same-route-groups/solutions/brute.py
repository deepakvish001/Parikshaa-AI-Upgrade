import sys

# Plainly correct: turn every list into a Python set, then for each commuter look for the first
# earlier commuter with an equal set (set == set ignores order and repeats). O(n^2) set compares.
data = sys.stdin.read().split()
n = int(data[0])
sets = []
pos = 1
for _ in range(n):
    k = int(data[pos])
    sets.append(set(int(x) for x in data[pos + 1:pos + 1 + k]))
    pos += 1 + k
leader = []
for t in range(n):
    lead = t
    for u in range(t):
        if sets[u] == sets[t]:
            lead = leader[u]
            break
    leader.append(lead)
size = {}
for t in range(n):
    size[leader[t]] = size.get(leader[t], 0) + 1
print(len(size), max(size.values()))
