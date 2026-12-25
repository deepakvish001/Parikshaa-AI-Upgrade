import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, shape, sensor, value = A[1], A[2], A[3], A[4]
kids = [None]
leaves = [0]
last = 0
for step in range(k):
    if shape in ("yes", "no", "zig"):
        at = last
        if at in leaves[-2:]:
            leaves.remove(at)
    elif shape == "even":
        at = leaves[step]
    else:
        at = leaves.pop(rng.randrange(len(leaves)))
    first = len(kids)
    kids.append(None)
    kids.append(None)
    c = rng.choice("TF") if sensor == "mix" else sensor
    kids[at] = (c, first, first + 1)
    leaves.append(first)
    leaves.append(first + 1)
    if shape == "yes":
        last = first
    elif shape == "no":
        last = first + 1
    elif shape == "zig":
        last = first + step % 2
out = []
todo = [0]
pool = "0123456789" if value == "digit" else "TF" if value == "letter" else "0123456789TF"
while todo:
    node = todo.pop()
    if isinstance(node, str):
        out.append(node)
    elif kids[node] is None:
        out.append(rng.choice(pool))
    else:
        c, x, y = kids[node]
        todo += [y, ":", x, "?", c]
print("".join(out))
