import sys

# Bug: undo calls items.pop() without checking that the log has an entry.
# On an empty list, pop() raises IndexError and the program crashes.
data = sys.stdin.buffer.read().split()
q = int(data[0])
items = []
out = []
pos = 1
for _ in range(q):
    op = data[pos]
    pos += 1
    if op == b"add":
        items.append(int(data[pos]))
        pos += 1
    elif op == b"undo":
        items.pop()
    else:
        out.append(str(items[-1]) if items else "EMPTY")
sys.stdout.write("\n".join(out) + "\n")
