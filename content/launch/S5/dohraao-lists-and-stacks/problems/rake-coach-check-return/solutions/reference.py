import sys

# The rake is a doubly linked list kept in two arrays: prv[x] and nxt[x] are the coaches in front
# of and behind coach x. Coach 0 is the engine (a sentinel at the front) and coach n + 1 is a
# sentinel at the far end, so no coach needs a special case.
# The pit line is a dead end: the coach sent last comes back first, so the coaches out are a stack.
n = 0
prv = []
nxt = []
pit = []


def detach_coach(x):
    a, b = prv[x], nxt[x]
    nxt[a] = b  # unlink x: its neighbours now point at each other
    prv[b] = a
    # x itself keeps prv[x] = a and nxt[x] = b: that is where it must come back.
    pit.append(x)  # viz: detach


def put_back():
    # Returns the coach that came back, or 0 if the pit line was empty.
    if not pit:
        return 0
    x = pit.pop()
    # Every coach that left after x has already come back (the pit is a stack), so the rake is
    # exactly as it was just after x left: prv[x] and nxt[x] are next to each other again.
    a, b = prv[x], nxt[x]
    nxt[a] = x
    prv[b] = x
    return x  # viz: back


def neighbours(x):
    front = prv[x]  # 0 is the engine: no coach in front
    behind = nxt[x]
    if behind == n + 1:
        behind = 0  # the end sentinel: no coach behind
    return front, behind  # viz: ask


def main():
    global n, prv, nxt
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    prv = [i - 1 for i in range(n + 2)]
    nxt = [i + 1 for i in range(n + 2)]
    out = []
    pos = 2
    for _ in range(q):
        c = data[pos]
        pos += 1
        if c == b"D":
            detach_coach(int(data[pos]))
            pos += 1
        elif c == b"R":
            put_back()
        else:
            a, b = neighbours(int(data[pos]))
            pos += 1
            out.append(f"{a} {b}")
    sys.stdout.write("\n".join(out) + "\n")


main()
