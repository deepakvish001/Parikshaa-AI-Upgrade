import sys

# The train lives in an array with room on both sides: coaches are in train[head..tail-1].
# Attaching at the front writes to head - 1, so the index of a coach never changes while it is attached.
train = []
head = 0
tail = 0
at = {}  # coach number -> its index in train, only while the coach is attached


def attach_front(x):
    global head
    head -= 1
    train[head] = x
    at[x] = head  # viz: front


def attach_back(x):
    global tail
    train[tail] = x
    at[x] = tail  # viz: back
    tail += 1


def detach_front():
    # Return the coach at the engine end and remove it, or -1 if the train is empty.
    global head
    if head == tail:
        return -1
    x = train[head]
    del at[x]
    head += 1  # viz: detach
    return x


def detach_back():
    global tail
    if head == tail:
        return -1
    tail -= 1
    x = train[tail]
    del at[x]  # viz: detach
    return x


def position_of(x):
    # Position from the engine, 1-based: how far the coach's index is from head, plus 1.
    if x not in at:
        return -1
    idx = at[x]
    pos = idx - head + 1  # viz: pos
    return pos


def main():
    global train, head, tail
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    train = [0] * (2 * q + 2)
    head = tail = q + 1
    out = []
    p = 1
    for _ in range(q):
        op = data[p]
        p += 1
        if op == b"F":
            attach_front(int(data[p]))
            p += 1
        elif op == b"B":
            attach_back(int(data[p]))
            p += 1
        elif op == b"f" or op == b"b":
            x = detach_front() if op == b"f" else detach_back()
            out.append("EMPTY" if x == -1 else str(x))
        else:
            r = position_of(int(data[p]))
            p += 1
            out.append("GONE" if r == -1 else str(r))
    sys.stdout.write("\n".join(out) + ("\n" if out else ""))


main()
