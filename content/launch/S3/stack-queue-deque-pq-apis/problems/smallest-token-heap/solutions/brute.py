import sys

# Plainly correct: keep every value in a list and, on each pop, find and remove the minimum.
data = sys.stdin.read().split()
q = int(data[0])
box = []
lines = []
p = 1
for _ in range(q):
    cmd = data[p]
    p += 1
    if cmd == "push":
        box.append(int(data[p]))
        p += 1
    elif box:
        m = min(box)
        box.remove(m)
        lines.append(str(m))
    else:
        lines.append("EMPTY")
print("\n".join(lines))
