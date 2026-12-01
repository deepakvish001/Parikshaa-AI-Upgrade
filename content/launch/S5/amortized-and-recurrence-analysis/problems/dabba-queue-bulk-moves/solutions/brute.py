import sys

# Brute force: two real stacks of dabba numbers, one dabba at a time.
data = sys.stdin.read().split()
q = int(data[0])
pos = 1
A, B = [], []
nxt = 1
moves = best = 0
out = []


def carry():
    global moves
    c = 0
    while A:
        B.append(A.pop())
        c += 1
    moves += c
    return c


for _ in range(q):
    op = data[pos]
    pos += 1
    cost = 0
    if op == "+":
        k = int(data[pos])
        pos += 1
        for _ in range(k):
            A.append(nxt)
            nxt += 1
    elif op == "-":
        k = int(data[pos])
        pos += 1
        for _ in range(k):
            if not B:
                cost += carry()
            B.pop()
    else:
        if not A and not B:
            out.append("EMPTY")
        else:
            if not B:
                cost += carry()
            out.append(str(B[-1]))
    best = max(best, cost)
out.append("%d %d" % (moves, best))
print("\n".join(out))
