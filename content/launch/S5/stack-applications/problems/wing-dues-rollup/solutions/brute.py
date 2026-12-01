import sys

# Brute force: the plain recursive postorder (fine on the small tests where it runs).
sys.setrecursionlimit(10000)
data = sys.stdin.read().split()
n = int(data[0])
par = [0, 0] + [int(x) for x in data[1:n]]
dues = [0] + [int(x) for x in data[n:2 * n]]
kids = [[] for _ in range(n + 1)]
for i in range(2, n + 1):
    kids[par[i]].append(i)
lines = []


def report(v):
    t = dues[v]
    for c in kids[v]:
        t += report(c)
    lines.append(f"{v} {t}")
    return t


report(1)
print("\n".join(lines))
