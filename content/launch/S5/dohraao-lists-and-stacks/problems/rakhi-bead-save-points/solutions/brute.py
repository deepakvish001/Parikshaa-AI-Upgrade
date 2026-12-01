import sys

# Brute force: keep the string and the save points, and count the colours with a set on every question.
data = sys.stdin.read().split()
q = int(data[0])
pos = 1
beads = []
knots = []
out = []
for _ in range(q):
    cmd = data[pos]
    pos += 1
    if cmd == "+":
        beads.append(int(data[pos]))
        pos += 1
    elif cmd == "S":
        knots.append(len(beads))
    elif cmd == "B":
        if knots:
            beads = beads[:knots.pop()]
    else:
        out.append(str(len(set(beads))))
print("\n".join(out))
