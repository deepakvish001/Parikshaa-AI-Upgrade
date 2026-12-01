import sys

# Plainly correct: stall j is on the ray through stall i exactly when the 2 points are parallel
# (cross product 0) and on the same side of the tower (dot product > 0). Count that for every i.
data = sys.stdin.read().split()
n = int(data[0])
p = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
best = 0
for x1, y1 in p:
    c = 0
    for x2, y2 in p:
        if x1 * y2 - y1 * x2 == 0 and x1 * x2 + y1 * y2 > 0:
            c += 1
    best = max(best, c)
print(best)
