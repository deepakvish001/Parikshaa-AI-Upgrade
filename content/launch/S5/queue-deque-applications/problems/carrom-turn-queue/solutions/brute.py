# The simplest idea: a Python list of players in turn order; a leave removes the player by searching for them.
import sys

data = sys.stdin.read().split()
q = int(data[0])
line = []
out = []
p = 1
for _ in range(q):
    op = data[p]
    p += 1
    if op == "J":
        line.append(int(data[p]))
        p += 1
    elif op == "L":
        line.remove(int(data[p]))
        p += 1
    elif op == "T":
        if line:
            x = line.pop(0)
            line.append(x)
            out.append(str(x))
        else:
            out.append("EMPTY")
    else:
        out.append(str(line[0]) if line else "EMPTY")
sys.stdout.write("\n".join(out) + ("\n" if out else ""))
