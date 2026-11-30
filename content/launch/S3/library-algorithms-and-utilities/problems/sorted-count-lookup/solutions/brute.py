import sys

# Plainly correct: for every query, walk the whole list and count the equal values.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(t) for t in data[2:2 + n]]
lines = []
for j in range(q):
    x = int(data[2 + n + j])
    c = 0
    for v in a:
        if v == x:
            c += 1
    lines.append(str(c))
print("\n".join(lines))
