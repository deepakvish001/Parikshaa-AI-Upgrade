import sys

# Bug: after a child leaves, the parcel is moved 1 more place: idx + 1. But pop()
# already shifted the next child into position idx, so this skips 1 child.
data = sys.stdin.buffer.read().split()
n = int(data[0])
kids = list(range(1, n + 1))
idx = 0
left = []
for j in range(n - 1):
    s = int(data[1 + j])
    m = len(kids)
    idx = (idx + s % m) % m
    left.append(kids.pop(idx))
    if kids:
        idx = (idx + 1) % len(kids)
sys.stdout.write(" ".join(map(str, left)) + "\n" + str(kids[0]) + "\n")
