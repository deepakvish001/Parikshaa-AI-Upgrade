# The simplest idea: a Python list from the engine to the back; find a coach with index().
import sys

data = sys.stdin.read().split()
q = int(data[0])
train = []
out = []
p = 1
for _ in range(q):
    op = data[p]
    p += 1
    if op == "F":
        train.insert(0, int(data[p]))
        p += 1
    elif op == "B":
        train.append(int(data[p]))
        p += 1
    elif op == "f":
        out.append(str(train.pop(0)) if train else "EMPTY")
    elif op == "b":
        out.append(str(train.pop()) if train else "EMPTY")
    else:
        x = int(data[p])
        p += 1
        out.append(str(train.index(x) + 1) if x in train else "GONE")
sys.stdout.write("\n".join(out) + ("\n" if out else ""))
