import sys

# Plainly correct, no set: a list with a linear search for every add and drop, and a sort
# of the list at every show.
data = sys.stdin.read().split()
q = int(data[0])
roster = []
lines = []
pos = 1
for _ in range(q):
    op = data[pos]
    pos += 1
    if op == "show":
        lines.append(" ".join(sorted(roster)) if roster else "EMPTY")
        continue
    name = data[pos]
    pos += 1
    if op == "add":
        if name not in roster:
            roster.append(name)
    elif name in roster:
        roster.remove(name)
print("\n".join(lines))
