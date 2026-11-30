import sys

# Plainly correct: a plain list, served with pop(0), which shifts every name left each time.
data = sys.stdin.read().split()
q = int(data[0])
line = []
lines = []
p = 1
for _ in range(q):
    cmd = data[p]
    p += 1
    if cmd == "join":
        line.append(data[p])
        p += 1
    elif cmd == "serve":
        lines.append(line.pop(0) if line else "NOBODY")
    else:
        lines.append(str(len(line)))
print("\n".join(lines))
