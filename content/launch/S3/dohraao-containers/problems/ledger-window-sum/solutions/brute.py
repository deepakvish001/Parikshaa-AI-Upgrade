import sys

# Plainly correct: keep the screen as a plain list, rebuild it on every change, and add it up
# from scratch for every total.
data = sys.stdin.read().split()
q, k = int(data[0]), int(data[1])
screen = []
lines = []
pos = 2
for _ in range(q):
    op = data[pos]
    if op == "pay":
        screen.append(int(data[pos + 1]))
        pos += 2
        if len(screen) > k:
            screen = screen[1:]
    elif op == "undo":
        pos += 1
        if screen:
            screen = screen[:-1]
    else:
        pos += 1
        lines.append(str(sum(screen)))
print("\n".join(lines))
