import sys

# Brute force: keep the rake as a plain list of coach numbers. Detach = find and remove, and
# remember the place; put back = insert at that place (valid, because later coaches came back first).
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
rake = list(range(1, n + 1))
pit = []
out = []
pos = 2
for _ in range(q):
    c = data[pos]
    pos += 1
    if c == "D":
        x = int(data[pos])
        pos += 1
        i = rake.index(x)
        rake.pop(i)
        pit.append((x, i))
    elif c == "R":
        if pit:
            x, i = pit.pop()
            rake.insert(i, x)
    else:
        x = int(data[pos])
        pos += 1
        i = rake.index(x)
        a = rake[i - 1] if i > 0 else 0
        b = rake[i + 1] if i + 1 < len(rake) else 0
        out.append(f"{a} {b}")
print("\n".join(out))
