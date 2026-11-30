import sys


def group_by_remainder(v, k):
    groups = [[] for _ in range(k)]
    for x in v:
        groups[x % k].append(x)
    return groups


# Wrong: prints only the lists that have values. The statement asks for all k lines,
# with "r: -" for an empty list, so every empty list is a missing line.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
v = [int(t) for t in data[2:2 + n]]
groups = group_by_remainder(v, k)
for r in range(k):
    if groups[r]:
        print(str(r) + ": " + " ".join(map(str, groups[r])))
