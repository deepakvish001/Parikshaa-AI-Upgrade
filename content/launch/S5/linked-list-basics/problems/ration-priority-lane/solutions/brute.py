import sys

# Brute force: a plain Python list. join appends, vip inserts at index 0, serve pops index 0.
# Correct, but insert(0) and pop(0) shift the whole list: O(n) each.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    q = int(data[pos])
    pos += 1
    line = []
    for _ in range(q):
        op = data[pos]
        if op == "join":
            line.append(data[pos + 1])
            pos += 2
        elif op == "vip":
            line.insert(0, data[pos + 1])
            pos += 2
        else:
            out.append(line.pop(0) if line else "empty")
            pos += 1
    out.append(" ".join(line) if line else "empty")
print("\n".join(out))
