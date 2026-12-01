# The simplest idea: a Python list from front to back; about turn really reverses it.
import sys

data = sys.stdin.read().split()
q = int(data[0])
line = []
out = []
p = 1
for _ in range(q):
    op = data[p]
    p += 1
    if op == "F":
        line.insert(0, int(data[p]))
        p += 1
    elif op == "B":
        line.append(int(data[p]))
        p += 1
    elif op == "f":
        out.append(str(line.pop(0)) if line else "EMPTY")
    elif op == "b":
        out.append(str(line.pop()) if line else "EMPTY")
    elif op == "R":
        line.reverse()
    else:
        i = int(data[p])
        p += 1
        out.append(str(line[i - 1]) if i <= len(line) else "NONE")
sys.stdout.write("\n".join(out) + ("\n" if out else ""))
