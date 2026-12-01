import sys

# Plainly correct: for every start, extend the block to the right while no value repeats, and keep
# the largest total seen.
data = sys.stdin.read().split()
n = int(data[0])
p = [int(x) for x in data[1:1 + n]]
best = 0
for i in range(n):
    seen = set()
    s = 0
    for j in range(i, n):
        if p[j] in seen:
            break
        seen.add(p[j])
        s += p[j]
        best = max(best, s)
print(best)
