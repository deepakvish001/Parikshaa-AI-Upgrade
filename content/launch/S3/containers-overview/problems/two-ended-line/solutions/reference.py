import sys
from collections import deque

out = []
line = deque()


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    pos = 1
    for _ in range(q):
        op = data[pos]
        pos += 1
        if op == b"pf":
            x = int(data[pos])
            pos += 1
            line.appendleft(x)                                        # viz: pf
        elif op == b"pb":
            x = int(data[pos])
            pos += 1
            line.append(x)                                            # viz: pb
        elif op == b"of":
            out.append(str(line.popleft()) if line else "EMPTY")      # viz: of
        else:
            out.append(str(line.pop()) if line else "EMPTY")          # viz: ob
    sys.stdout.write("\n".join(out) + "\n")


main()
