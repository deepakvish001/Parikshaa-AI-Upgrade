import sys

# Brute force: real Python objects. Each "new" makes a Box object, and each variable holds a
# reference to a Box (or None). Python's own "is" answers "same box?".


class Box:
    def __init__(self, value):
        self.val = value


lines = sys.stdin.read().split("\n")
m = int(lines[0])
var = {}
out = []
for line in lines[1:1 + m]:
    p = line.split()
    if p[0] == "print":
        b = var.get(p[1])
        out.append("null" if b is None else str(b.val))
    elif p[0] == "same":
        out.append("YES" if var.get(p[1]) is var.get(p[2]) else "NO")
    elif p[0].endswith(".val"):
        var[p[0][:-4]].val = int(p[2])
    elif p[2] == "new":
        var[p[0]] = Box(int(p[3]))
    elif p[2] == "null":
        var[p[0]] = None
    else:
        var[p[0]] = var.get(p[2])
print("\n".join(out))
