import sys
from collections import deque

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    # deque: popleft() and append() are O(1), and rotate(-m) moves the first m badges to the back.
    dq = deque(int(t) for t in data[2:2 + n])
    p = 2 + n
    for _ in range(q):
        op = data[p]
        p += 1
        if op == b"R":
            k = int(data[p])
            p += 1
            if dq:
                m = k % len(dq)       # k full turns of the whole roster change nothing
                dq.rotate(-m)                                                  # viz: turn
        elif op == b"A":
            dq.append(int(data[p]))
            p += 1
        elif op == b"F":
            out.append(str(dq[0]) if dq else "EMPTY")                          # viz: look
        else:
            out.append(str(dq.popleft()) if dq else "EMPTY")                   # viz: leave
    sys.stdout.write("\n".join(out) + "\n")


main()
