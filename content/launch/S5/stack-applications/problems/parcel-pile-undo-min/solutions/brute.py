import sys

# Brute force: keep the whole pile after every change in a list of snapshots.
# Undo just goes back one snapshot; min scans the pile. Slow, but clearly right.
data = sys.stdin.read().split()
q = int(data[0])
pos = 1
states = [[]]  # states[-1] is the pile now; older entries are the piles before each change
out = []
for _ in range(q):
    c = data[pos]
    pos += 1
    pile = states[-1]
    if c == "+":
        states.append(pile + [int(data[pos])])
        pos += 1
    elif c == "-":
        if pile:
            states.append(pile[:-1])
    elif c == "u":
        if len(states) > 1:
            states.pop()
    else:
        out.append(str(min(pile)) if pile else "EMPTY")
print("\n".join(out))
