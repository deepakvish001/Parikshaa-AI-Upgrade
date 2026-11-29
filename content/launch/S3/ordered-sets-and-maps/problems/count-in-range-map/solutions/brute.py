import sys

# Plainly correct: keep every box in a plain list and count the boxes in [l, r] by looking at
# all of them. O(q^2), fine for the small tests.
data = sys.stdin.read().split()
q = int(data[0])
boxes = []
lines = []
pos = 1
for _ in range(q):
    if data[pos] == "add":
        boxes.append(int(data[pos + 1]))
        pos += 2
    else:
        l, r = int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        lines.append(str(sum(1 for w in boxes if l <= w <= r)))
print("\n".join(lines))
