import sys

# Plainly correct: try every start l, walk right with a set of the crops seen, and stop at the
# first r where the set holds k crops. That window a[l..r] is the shortest one starting at l.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
best = -1
for l in range(n):
    seen = set()
    for r in range(l, n):
        seen.add(a[r])
        if len(seen) >= k:
            if best == -1 or r - l + 1 < best:
                best = r - l + 1
            break
print(best)
