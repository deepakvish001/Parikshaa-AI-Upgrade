import sys

sys.setrecursionlimit(20000)


# Wrong: writes k only before the call, so the walk back up is never printed.
def ring(k, line):
    if k == 0:
        return
    line.append(k)
    ring(k - 1, line)


data = sys.stdin.read().split()
t = int(data[0])
out = []
for i in range(1, t + 1):
    line = []
    ring(int(data[i]), line)
    out.append(" ".join(map(str, line)))
print("\n".join(out))
