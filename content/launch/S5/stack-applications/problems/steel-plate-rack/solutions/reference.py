import sys

# The rack: an array a of size cap, and sz = how many plates are on it.
# The top plate is a[sz - 1].
a = []
sz = 0
cap = 0


def push_plate(x):
    global sz
    if sz == cap:
        return False  # viz: full
    a[sz] = x
    sz += 1  # viz: push
    return True


def pop_plate():
    global sz
    if sz == 0:
        return -1  # viz: empty
    sz -= 1
    x = a[sz]  # viz: pop
    return x


def top_plate():
    if sz == 0:
        return -1
    return a[sz - 1]  # viz: peek


def main():
    global a, cap
    data = sys.stdin.buffer.read().split()
    cap, q = int(data[0]), int(data[1])
    a = [0] * cap
    out = []
    i = 2
    for _ in range(q):
        cmd = data[i]
        i += 1
        if cmd == b"put":
            x = int(data[i])
            i += 1
            out.append("OK" if push_plate(x) else "FULL")
        else:
            got = pop_plate() if cmd == b"take" else top_plate()
            out.append("EMPTY" if got == -1 else str(got))
    sys.stdout.write("\n".join(out) + "\n")


main()
