import sys

# Bug: take lowers the count but never removes a name whose count reaches 0, so
# kinds = len(box) still counts names with no token left in the box.
data = sys.stdin.buffer.read().split()
q = int(data[0])
box = {}
out = []
p = 1
for _ in range(q):
    cmd = data[p]
    p += 1
    if cmd == b"kinds":
        out.append(str(len(box)))
        continue
    t = data[p]
    p += 1
    if cmd == b"ask":
        out.append(str(box.get(t, 0)))
        continue
    x = int(data[p])
    p += 1
    if cmd == b"give":
        box[t] = box.get(t, 0) + x
    else:
        have = box.get(t, 0)
        got = min(have, x)
        if t in box:
            box[t] = have - got
        out.append(str(got))
sys.stdout.write("\n".join(out) + "\n")
