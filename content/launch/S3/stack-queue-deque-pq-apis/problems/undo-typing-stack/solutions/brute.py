import sys

# Plainly correct: keep the text as a plain string and rebuild it on every change.
data = sys.stdin.read().split()
q = int(data[0])
s = ""
lines = []
p = 1
for _ in range(q):
    cmd = data[p]
    p += 1
    if cmd == "type":
        s = s + data[p]
        p += 1
    elif cmd == "undo":
        s = s[:len(s) - 1]
    else:
        lines.append(s if s != "" else "EMPTY")
print("\n".join(lines))
