import sys
from collections import deque

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    # collections.deque is Python's queue: append joins at the back, popleft serves the front,
    # both O(1). A plain list's pop(0) would shift every name left on each serve.
    line = deque()
    p = 1
    for i in range(q):
        cmd = data[p]
        p += 1
        if cmd == b"join":
            name = data[p].decode()
            p += 1
            line.append(name)                                      # viz: join
        elif cmd == b"serve":
            if line:
                out.append(line.popleft())                         # viz: serve
            else:
                out.append("NOBODY")                               # viz: nobody
        else:
            out.append(str(len(line)))                             # viz: size
    sys.stdout.write("\n".join(out) + "\n")


main()
