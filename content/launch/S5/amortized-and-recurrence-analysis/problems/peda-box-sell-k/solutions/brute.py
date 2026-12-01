import sys

# Brute force: no stack at all. Keep every box ever added with a flag "still in the pile".
# To sell, walk down from the newest box and sell boxes that are still there, until k are sold
# or the bottom is reached.
data = sys.stdin.read().split()
q = int(data[0])
pos = 1
boxes = []
here = []
cost = 0
for _ in range(q):
    op, v = data[pos], int(data[pos + 1])
    pos += 2
    if op == "add":
        boxes.append(v)
        here.append(True)
        cost += 1
    else:
        sold = 0
        j = len(boxes) - 1
        while j >= 0 and sold < v:
            if here[j]:
                here[j] = False
                sold += 1
            j -= 1
        cost += sold
top = "EMPTY"
for j in range(len(boxes) - 1, -1, -1):
    if here[j]:
        top = str(boxes[j])
        break
print(cost)
print(top)
