import sys

# Bug: for every delivery, move all of crate A into crate B, take the top, and move everything
# back into crate A. The numbers come out right, but the moves are counted both ways every time.
inp = []
moves = 0


def pop_dabba():
    global moves
    if not inp:
        return -1
    out = []
    while inp:
        out.append(inp.pop())
        moves += 1
    x = out.pop()
    while out:
        inp.append(out.pop())
        moves += 1
    return x


data = sys.stdin.buffer.read().split()
q = int(data[0])
pos = 1
res = []
for _ in range(q):
    if data[pos] == b"+":
        inp.append(int(data[pos + 1]))
        pos += 2
    else:
        x = pop_dabba()
        res.append("EMPTY" if x == -1 else str(x))
        pos += 1
res.append(str(moves))
print("\n".join(res))
