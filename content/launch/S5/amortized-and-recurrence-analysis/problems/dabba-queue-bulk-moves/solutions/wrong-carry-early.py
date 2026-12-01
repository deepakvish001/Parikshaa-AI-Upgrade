import sys

# Bug: carries crate A over as soon as crate B becomes empty after a removal, instead of waiting
# until a dabba is really needed. Dabbas that are never asked for get carried too.
a = b = gone = moves = 0


def carry_all():
    global a, b, moves
    moves += a
    b += a
    a = 0


data = sys.stdin.buffer.read().split()
q = int(data[0])
pos = 1
out = []
best = 0
for _ in range(q):
    op = data[pos]
    pos += 1
    before = moves
    if op == b"+":
        a += int(data[pos])
        pos += 1
    elif op == b"-":
        k = int(data[pos])
        pos += 1
        gone += k
        if b < k:
            k -= b
            b = 0
            carry_all()
        b -= k
        if b == 0:
            carry_all()
    else:
        if a + b == 0:
            out.append("EMPTY")
        else:
            if b == 0:
                carry_all()
            out.append(str(gone + 1))
    best = max(best, moves - before)
out.append("%d %d" % (moves, best))
print("\n".join(out))
