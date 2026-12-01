import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    keys = data[1].decode()
    k = len(keys)
    # A doubly linked list in 3 arrays. Node 0 is a sentinel that sits both before
    # the first letter and after the last one, so the list is a ring.
    nxt = [0] * (k + 1)
    prv = [0] * (k + 1)
    ch = ["^"] * (k + 1)  # ch[0] is never printed; "^" marks the start in the dry run
    cur = 0  # the node just left of the cursor; 0 means the cursor is at the start
    used = 0
    size = 0

    def link_after(a, x):  # put node x right after node a
        b = nxt[a]
        prv[x], nxt[x] = a, b
        nxt[a] = x
        prv[b] = x

    def unlink(x):  # take node x out of the ring
        a, b = prv[x], nxt[x]
        nxt[a] = b
        prv[b] = a

    for key in keys:
        if key >= "a":  # a lowercase letter: type it
            used += 1
            ch[used] = key
            link_after(cur, used)
            cur = used
            size += 1
        elif key == "L":
            if cur != 0:
                cur = prv[cur]
        elif key == "R":
            if nxt[cur] != 0:
                cur = nxt[cur]
        elif key == "B":
            if cur != 0:  # nothing to the left at the start
                unlink(cur)
                cur = prv[cur]
                size -= 1
        elif key == "D":
            if nxt[cur] != 0:  # nothing to the right at the end
                unlink(nxt[cur])
                size -= 1
        elif key == "H":
            cur = 0
        else:  # "E": the last letter is the 1 just before the sentinel
            cur = prv[0]
        left = ch[cur]                                                         # viz: key
    parts = []
    x = nxt[0]
    while x != 0:
        parts.append(ch[x])
        x = nxt[x]
    text = "".join(parts) if parts else "EMPTY"
    out.append(text)                                                           # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
