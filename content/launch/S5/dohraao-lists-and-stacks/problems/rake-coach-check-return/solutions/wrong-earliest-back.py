import sys

# Brings back the coach that left EARLIEST (a queue), not the one sent last, and uses that coach's
# old neighbours. The pit line is a dead end, so this is the wrong coach, and its old neighbours
# may not even be next to each other any more.
from collections import deque


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    prv = [i - 1 for i in range(n + 2)]
    nxt = [i + 1 for i in range(n + 2)]
    pit = deque()
    out = []
    pos = 2
    for _ in range(q):
        c = data[pos]
        pos += 1
        if c == b"D":
            x = int(data[pos])
            pos += 1
            a, b = prv[x], nxt[x]
            nxt[a] = b
            prv[b] = a
            pit.append(x)
        elif c == b"R":
            if pit:
                x = pit.popleft()
                a, b = prv[x], nxt[x]
                nxt[a] = x
                prv[b] = x
        else:
            x = int(data[pos])
            pos += 1
            b = nxt[x]
            out.append(f"{prv[x]} {0 if b == n + 1 else b}")
    sys.stdout.write("\n".join(out) + "\n")


main()
