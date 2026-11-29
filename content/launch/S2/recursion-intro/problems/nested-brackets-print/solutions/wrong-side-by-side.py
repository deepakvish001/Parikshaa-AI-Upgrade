import sys

sys.setrecursionlimit(20000)


# Wrong: puts the pairs side by side instead of one inside the other,
# so depth 3 prints ()()() instead of ((())). Only d = 0 and d = 1 come out right.
def brackets(d):
    if d == 0:
        return ""
    return "()" + brackets(d - 1)


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    out.append(brackets(int(data[1 + q])))
sys.stdout.write("\n".join(out) + "\n")
