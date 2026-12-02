import sys

# The plainest idea: for every different badge, count it again over the whole list.
data = sys.stdin.read().split()
n = int(data[0])
b = [int(x) for x in data[1:1 + n]]
best = None
for v in sorted(set(b)):
    c = b.count(v)
    if best is None or c < best[1]:
        best = (v, c)
print(best[0], best[1])
