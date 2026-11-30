import sys


# Wrong: indents each line by its value n instead of its depth in the tree.
# The root walk(n) gets 2n spaces and the leaves walk(0) get none, so the picture is upside down.
def walk(n, lines):
    lines.append("  " * n + "walk(" + str(n) + ")")
    if n < 2:
        return 1
    return 1 + walk(n - 1, lines) + walk(n - 2, lines)


data = sys.stdin.read().split()
t = int(data[0])
lines = []
for q in range(t):
    calls = walk(int(data[1 + q]), lines)
    lines.append("calls: " + str(calls))
print("\n".join(lines))
