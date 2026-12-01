import sys

# Plainly correct: keep every ticket in a plain list and answer each line by looking at the
# whole list. O(q^2), fine for the small tests.
data = sys.stdin.read().split()
q = int(data[0])
desk = []
lines = []
for k in range(q):
    op, x = data[1 + 2 * k], int(data[2 + 2 * k])
    if op == "add":
        desk.append(x)
    elif op == "sell":
        if x in desk:
            desk.remove(x)
            lines.append("YES")
        else:
            lines.append("NO")
    elif op == "count":
        lines.append(str(desk.count(x)))
    else:
        above = [v for v in desk if v > x]
        lines.append(str(min(above)) if above else "NONE")
print("\n".join(lines))
