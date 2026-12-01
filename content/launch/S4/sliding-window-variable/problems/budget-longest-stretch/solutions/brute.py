import sys

# Plainly correct: try every start l and every end r, add the days l..r from scratch, and keep
# the longest stretch whose total is at most S.
data = sys.stdin.read().split()
n, S = int(data[0]), int(data[1])
c = [int(x) for x in data[2:2 + n]]
best = 0
for l in range(n):
    for r in range(l, n):
        if sum(c[l:r + 1]) <= S:
            best = max(best, r - l + 1)
print(best)
