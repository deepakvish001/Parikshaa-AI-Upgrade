import sys

# Mistake: checks only that there is one more letter than operators,
# not that every operator finds two values when it comes. So +ab looks valid.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    s = data[1 + q]
    ops = sum(1 for c in s if c in "+-*/")
    if len(s) - ops != ops + 1:
        out.append("INVALID")
        continue
    height = best = 0
    for c in s:
        height += -1 if c in "+-*/" else 1
        best = max(best, height)
    out.append(str(best))
print("\n".join(out))
