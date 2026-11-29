import sys

# Plainly correct: keep the values in a Python set and, for every near line, sort all of them by
# (distance to x, value) and print the first k. For the small tests only.
data = sys.stdin.read().split()
q = int(data[0])
vals = set()
lines = []
pos = 1
for _ in range(q):
    op, x = data[pos], int(data[pos + 1])
    if op == "insert":
        vals.add(x)
        pos += 2
    elif op == "erase":
        vals.discard(x)
        pos += 2
    else:
        k = int(data[pos + 2])
        pos += 3
        if not vals:
            lines.append("NONE")
        else:
            best = sorted(vals, key=lambda w: (abs(w - x), w))[:k]
            lines.append(" ".join(map(str, best)))
print("\n".join(lines))
