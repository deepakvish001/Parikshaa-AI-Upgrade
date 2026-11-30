import sys

# Bug: get i reads buf[head + i], as if i were 0-based. It prints the item after the one asked
# for, and for the last item it reads a slot past the sequence (0 or an old popped value).
data = sys.stdin.buffer.read().split()
q = int(data[0])
buf = [0] * (2 * q + 1)
head = tail = q
pos = 1
out = []
for _ in range(q):
    op = data[pos]
    pos += 1
    if op == b"pf":
        head -= 1
        buf[head] = int(data[pos])
        pos += 1
    elif op == b"pb":
        buf[tail] = int(data[pos])
        tail += 1
        pos += 1
    elif op == b"get":
        out.append(buf[head + int(data[pos])])
        pos += 1
    elif op == b"of":
        head += 1
    else:
        tail -= 1
sys.stdout.write("\n".join(map(str, out)) + "\n")
