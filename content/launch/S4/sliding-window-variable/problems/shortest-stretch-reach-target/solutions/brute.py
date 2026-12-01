import sys

# Plainly correct: try every start l and every end r, add the days l..r from scratch, and keep
# the shortest stretch whose total is at least S. 0 if there is none.
data = sys.stdin.read().split()
n, S = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
best = 0
for l in range(n):
    for r in range(l, n):
        if sum(a[l:r + 1]) >= S:
            if best == 0 or r - l + 1 < best:
                best = r - l + 1
print(best)
