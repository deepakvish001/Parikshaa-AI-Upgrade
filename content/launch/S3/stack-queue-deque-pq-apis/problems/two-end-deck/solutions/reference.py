import sys
from collections import deque

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    # collections.deque works at both ends in O(1). The left end is the top of the deck:
    # appendleft / popleft work on the top, append / pop on the bottom.
    deck = deque(int(t) for t in data[2:2 + n])
    size = len(deck)                                               # viz: start
    p = 2 + n
    for i in range(q):
        cmd = data[p]
        p += 1
        if cmd == b"top":
            x = int(data[p])
            p += 1
            deck.appendleft(x)                                     # viz: top
        elif cmd == b"bottom":
            x = int(data[p])
            p += 1
            deck.append(x)                                         # viz: bottom
        elif not deck:
            out.append("NONE")                                     # viz: none
        elif cmd == b"draw-top":
            out.append(str(deck.popleft()))                        # viz: draw-top
        else:
            out.append(str(deck.pop()))                            # viz: draw-bottom
    out.append(" ".join(map(str, deck)) if deck else "EMPTY")
    sys.stdout.write("\n".join(out) + "\n")


main()
