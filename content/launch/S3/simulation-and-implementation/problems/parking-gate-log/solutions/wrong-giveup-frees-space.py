import sys
from collections import deque

# WRONG: every L line is read as "a parked car drives out". A waiting car that gives up
# makes a space that does not exist, and it also stays in the line and can get a space later.
data = sys.stdin.buffer.read().split()
c, q = int(data[0]), int(data[1])
got = [-1]
line = deque()
free = c
pos = 2
for _ in range(q):
    if data[pos] == b"A":
        t = int(data[pos + 1])
        pos += 2
        got.append(-1)
        x = len(got) - 1
        if free > 0:
            free -= 1
            got[x] = t
        else:
            line.append(x)
    else:
        t = int(data[pos + 2])
        pos += 3
        if line:
            got[line.popleft()] = t
        else:
            free += 1
sys.stdout.write("\n".join(str(v) for v in got[1:]) + "\n")
