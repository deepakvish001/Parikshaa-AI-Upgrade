import sys

# Bug: set.remove(name) raises KeyError when the name is not in the set. The first sample
# drops zoya, who never came, and the program stops with a runtime error.
data = sys.stdin.read().split()
q = int(data[0])
roster = set()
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
        roster.add(name)
    else:
        roster.remove(name)
print("\n".join(lines))
