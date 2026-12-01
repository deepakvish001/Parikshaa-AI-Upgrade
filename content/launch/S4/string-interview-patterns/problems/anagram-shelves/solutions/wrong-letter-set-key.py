import sys

# Mistake: the key is the SET of letters, so "dear" and "dread" (both a, d, e, r) land on one shelf,
# although "dread" has 2 d's.
data = sys.stdin.read().split()
n = int(data[0])
shelves = {}
for w in data[1:1 + n]:
    key = "".join(sorted(set(w)))
    shelves.setdefault(key, []).append(w)
groups = sorted(sorted(g) for g in shelves.values())
print(len(groups))
for g in groups:
    print(" ".join(g))
