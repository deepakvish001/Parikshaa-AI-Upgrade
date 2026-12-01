import sys
from collections import deque

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    # A deque works at both ends in O(1). flip = 0: the left end is the front of the line.
    # flip = 1: the line was turned, so the right end is the front. A turn only changes flip.
    line = deque(int(t) for t in data[2:2 + n])
    flip = 0                                                       # viz: start
    p = 2 + n
    for i in range(q):
        cmd = data[p]
        p += 1
        if cmd == b"in" or cmd == b"urgent":
            x = int(data[p])
            p += 1
            if (cmd == b"in") == (flip == 0):
                line.append(x)                                     # viz: right
            else:
                line.appendleft(x)                                 # viz: left
        elif cmd == b"turn":
            flip = 1 - flip                                        # viz: turn
        elif not line:
            out.append("EMPTY")                                    # viz: empty
        elif (cmd == b"ship") == (flip == 0):
            out.append(str(line.popleft()))                        # viz: take-left
        else:
            out.append(str(line.pop()))                            # viz: take-right
    rest = list(line) if flip == 0 else list(reversed(line))
    out.append(" ".join(map(str, rest)) if rest else "EMPTY")
    sys.stdout.write("\n".join(out) + "\n")


main()
