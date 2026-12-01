# The simplest idea: a deque of batches, and for every question the gcd of the whole line from scratch.
import sys
from collections import deque
from math import gcd

data = sys.stdin.read().split()
q = int(data[0])
line = deque()
out = []
p = 1
for _ in range(q):
    op = data[p]
    p += 1
    if op == "+":
        line.append(int(data[p]))
        p += 1
    elif op == "-":
        out.append(str(line.popleft()) if line else "EMPTY")
    else:
        g = 0
        for x in line:
            g = gcd(g, x)
        out.append(str(g))
print("\n".join(out))
