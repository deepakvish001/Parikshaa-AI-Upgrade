import sys

# Plainly correct: a plain list, front at index 0. A turn really reverses the list, and
# urgent x / ship use insert(0, x) / pop(0), which shift every parcel.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
line = [int(t) for t in data[2:2 + n]]
lines = []
p = 2 + n
for _ in range(q):
    cmd = data[p]
    p += 1
    if cmd == "in":
        line.append(int(data[p]))
        p += 1
    elif cmd == "urgent":
        line.insert(0, int(data[p]))
        p += 1
    elif cmd == "turn":
        line.reverse()
    elif len(line) == 0:
        lines.append("EMPTY")
    elif cmd == "ship":
        lines.append(str(line.pop(0)))
    else:
        lines.append(str(line.pop()))
lines.append(" ".join(map(str, line)) if line else "EMPTY")
print("\n".join(lines))
