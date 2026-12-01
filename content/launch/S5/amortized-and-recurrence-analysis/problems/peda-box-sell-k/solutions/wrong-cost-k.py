import sys

pile = []
cost = 0
data = sys.stdin.buffer.read().split()
q = int(data[0])
pos = 1
for _ in range(q):
    op, v = data[pos], int(data[pos + 1])
    pos += 2
    if op == b"add":
        pile.append(v)
        cost += 1
    else:
        # Bug: pays for k boxes, even when fewer boxes are in the pile.
        m = min(v, len(pile))
        del pile[len(pile) - m:]
        cost += v
print(cost)
print(pile[-1] if pile else "EMPTY")
