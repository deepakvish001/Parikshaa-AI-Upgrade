import sys

# Plainly correct: collect the boxes in order, pad with zeros. A box is lifted when its new
# slot (its rank among the boxes) differs from its old slot.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
boxes = []
lifted = 0
for i in range(n):
    if a[i] != 0:
        if len(boxes) != i:
            lifted += 1
        boxes.append(a[i])
row = boxes + [0] * (n - len(boxes))
print(" ".join(map(str, row)))
print(lifted)
