import sys

# Crate A holds a dabbas (newest on top), crate B holds b dabbas (oldest on top).
# Dabbas are numbered 1, 2, 3, ... in the order they arrive, so the oldest one still waiting
# is always number gone + 1.
a = 0
b = 0
gone = 0
moves = 0


def carry_all():
    # Crate B is empty: every dabba of crate A is carried over, one move each.
    global a, b, moves
    moves += a
    b += a
    a = 0  # viz: move


def add_dabbas(k):
    global a
    a += k  # viz: add


def remove_dabbas(k):
    # k oldest dabbas leave, one by one.
    global b, gone
    gone += k
    if b < k:
        k -= b  # the b dabbas in crate B leave without any move
        b = 0
        carry_all()  # the next one finds B empty: carry everything, once
    b -= k  # viz: take


def peek_oldest():
    # Return the number of the oldest dabba (carrying first if B is empty), or -1 if there is none.
    if a + b == 0:
        return -1
    if b == 0:
        carry_all()
    oldest = gone + 1  # viz: ask
    return oldest


def main():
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
            add_dabbas(int(data[pos]))
            pos += 1
        elif op == b"-":
            remove_dabbas(int(data[pos]))
            pos += 1
        else:
            x = peek_oldest()
            out.append("EMPTY" if x == -1 else str(x))
        best = max(best, moves - before)
    out.append("%d %d" % (moves, best))
    sys.stdout.write("\n".join(out) + "\n")


main()
