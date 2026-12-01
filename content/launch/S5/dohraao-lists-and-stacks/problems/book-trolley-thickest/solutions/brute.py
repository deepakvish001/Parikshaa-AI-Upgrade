import sys
from collections import deque

# Brute force: keep the row in a deque and scan it for the thickest book at every question.
data = sys.stdin.read().split()
q = int(data[0])
row = deque()
out = []
pos = 1
for _ in range(q):
    code = int(data[pos])
    pos += 1
    if code == 1:
        row.appendleft(int(data[pos]))
        pos += 1
    elif code == 2:
        row.append(int(data[pos]))
        pos += 1
    elif code == 3:
        row.popleft()
    elif code == 4:
        row.pop()
    else:
        out.append(str(max(row) if row else -1))
if out:
    print("\n".join(out))
