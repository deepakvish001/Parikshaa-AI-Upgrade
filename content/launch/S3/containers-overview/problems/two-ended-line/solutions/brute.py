import sys

# Plainly correct, O(q^2): a plain list, rebuilt with slicing at the front.
# Every front operation copies the whole list. Fine for the small tests it runs on.
data = sys.stdin.read().split()
q = int(data[0])
line = []
out = []
pos = 1
for _ in range(q):
    op = data[pos]
    pos += 1
    if op == "pf":
        line = [int(data[pos])] + line
        pos += 1
    elif op == "pb":
        line = line + [int(data[pos])]
        pos += 1
    elif not line:
        out.append("EMPTY")
    elif op == "of":
        out.append(str(line[0]))
        line = line[1:]
    else:
        out.append(str(line[-1]))
        line = line[:-1]
print("\n".join(out))
