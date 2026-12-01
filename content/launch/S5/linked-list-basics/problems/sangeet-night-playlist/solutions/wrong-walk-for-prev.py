import sys

# Correct answers, but slow: it keeps only cur, so every delete walks from the first song
# to find the node before cur. That is O(length) per delete, O(n * q) in the worst case.
val = [0]
nxt = [-1]
cur = -1


def new_node(x):
    val.append(x)
    nxt.append(-1)
    return len(val) - 1


def add_after(x):
    global cur
    k = new_node(x)
    if cur == -1:
        nxt[0] = k
        cur = k
        return
    nxt[k] = nxt[cur]
    nxt[cur] = k


def delete_current():
    global cur
    if cur == -1:
        return
    p = 0
    while nxt[p] != cur:  # SLOW: a walk from the dummy for every delete
        p = nxt[p]
    nxt[p] = nxt[cur]
    cur = nxt[p] if nxt[p] != -1 else nxt[0]


def move_next():
    global cur
    if cur == -1:
        return
    cur = nxt[cur] if nxt[cur] != -1 else nxt[0]


def go_first():
    global cur
    if cur == -1:
        return
    cur = nxt[0]


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    last = 0
    for i in range(n):
        k = new_node(int(data[2 + i]))
        nxt[last] = k
        last = k
    global cur
    cur = nxt[0]
    pos = 2 + n
    out = []
    for _ in range(q):
        c = data[pos]
        pos += 1
        if c == b"add":
            add_after(int(data[pos]))
            pos += 1
        elif c == b"del":
            delete_current()
        elif c == b"next":
            move_next()
        else:
            go_first()
        out.append(str(val[cur]) if cur != -1 else "0")
    songs = []
    k = nxt[0]
    while k != -1:
        songs.append(str(val[k]))
        k = nxt[k]
    out.append(" ".join(songs) if songs else "EMPTY")
    sys.stdout.write("\n".join(out) + "\n")


main()
