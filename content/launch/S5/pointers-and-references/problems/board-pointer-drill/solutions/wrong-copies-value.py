import sys

# Wrong: every variable keeps its own number, as if "b = a" copied the box.
# Then "b.val = 7" changes only b, aliases never see changes, and "same" can only compare numbers.
lines = sys.stdin.read().split("\n")
m = int(lines[0])
var = {}
out = []
for line in lines[1:1 + m]:
    p = line.split()
    if p[0] == "print":
        v = var.get(p[1])
        out.append("null" if v is None else str(v))
    elif p[0] == "same":
        out.append("YES" if var.get(p[1]) == var.get(p[2]) else "NO")
    elif p[0].endswith(".val"):
        var[p[0][:-4]] = int(p[2])
    elif p[2] == "new":
        var[p[0]] = int(p[3])
    elif p[2] == "null":
        var[p[0]] = None
    else:
        var[p[0]] = var.get(p[2])
print("\n".join(out))
