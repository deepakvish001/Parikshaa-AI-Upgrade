import sys

# Plainly correct: build the distinct list by checking every value against the list so far,
# sort it, and answer every query by walking the list. O(n^2 + n * q), fine for small tests.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
vals = []
for t in data[2:2 + n]:
    v = int(t)
    if v not in vals:
        vals.append(v)
vals.sort()
lines = [str(len(vals)), " ".join(map(str, vals))]
for j in range(q):
    x = int(data[2 + n + j])
    rank = "ABSENT"
    for i, v in enumerate(vals):
        if v == x:
            rank = str(i + 1)
    lines.append(rank)
print("\n".join(lines))
