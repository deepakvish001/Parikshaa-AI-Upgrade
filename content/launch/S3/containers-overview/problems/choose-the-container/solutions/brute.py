import sys

# Plainly correct: a plain Python list. insert(0, x) and pop(0) shift every item, so this is
# O(q^2) in the worst case: small tests only.
data = sys.stdin.read().split()
q = int(data[0])
seq = []
lines = []
pos = 1
for _ in range(q):
    op = data[pos]
    pos += 1
    if op == "pf":
        seq.insert(0, int(data[pos]))
        pos += 1
    elif op == "pb":
        seq.append(int(data[pos]))
        pos += 1
    elif op == "get":
        lines.append(str(seq[int(data[pos]) - 1]))
        pos += 1
    elif op == "of":
        seq.pop(0)
    else:
        seq.pop()
print("\n".join(lines))
