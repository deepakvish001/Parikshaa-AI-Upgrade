import sys

# Plainly correct: for every point, look at every stop and keep the one with the smallest distance.
# Stops are in increasing order, so replacing only on a strictly smaller distance keeps the smaller
# position on a tie.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
out = []
for p in map(int, data[2 + n:2 + n + q]):
    best = a[0]
    for s in a:
        if abs(s - p) < abs(best - p):
            best = s
    out.append(best)
print("\n".join(map(str, out)))
