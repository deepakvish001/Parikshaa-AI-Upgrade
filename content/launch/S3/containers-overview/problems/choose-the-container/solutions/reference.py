import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    # The sequence is buf[head:tail]. It starts empty in the middle; at most q pushes happen on
    # each side, so head never goes below 0 and tail never passes 2q. Every operation is O(1).
    buf = [0] * (2 * q + 1)
    head = q
    tail = q
    pos = 1
    for _ in range(q):
        op = data[pos]
        pos += 1
        if op == b"pf":
            x = int(data[pos])
            pos += 1
            head -= 1
            buf[head] = x   # viz: pf
        elif op == b"pb":
            x = int(data[pos])
            pos += 1
            buf[tail] = x
            tail += 1   # viz: pb
        elif op == b"get":
            i = int(data[pos])
            pos += 1
            out.append(buf[head + i - 1])   # viz: get
        elif op == b"of":
            head += 1   # viz: of
        else:
            tail -= 1   # viz: ob
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
