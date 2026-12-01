import sys

# The playlist lives in an array pool: node k has the song val[k] and the link nxt[k] (-1 = none).
# Node 0 is a dummy in front of the first song. cur is the current song's node (-1 when the
# playlist is empty) and prev is the node just before it, so nxt[prev] == cur whenever cur != -1.
val = [0]
nxt = [-1]
prev = 0
cur = -1


def new_node(x):
    val.append(x)
    nxt.append(-1)
    return len(val) - 1


def add_after(x):
    global prev, cur
    k = new_node(x)
    if cur == -1:
        # Empty playlist: x becomes the only song and the current one.
        nxt[0] = k
        prev, cur = 0, k
        return
    # Link x in right after cur. cur and prev do not change.
    nxt[k] = nxt[cur]
    nxt[cur] = k  # viz: add


def delete_current():
    global prev, cur
    if cur == -1:
        return
    # Unlink cur: the node before it now points past it. O(1), because we kept prev.
    nxt[prev] = nxt[cur]
    if nxt[prev] == -1:
        prev = 0  # cur was the last song: start again from the first one
    cur = nxt[prev]  # viz: del


def move_next():
    global prev, cur
    if cur == -1:
        return
    if nxt[cur] == -1:
        prev = 0  # from the last song, go back to the first one
    else:
        prev = cur
    cur = nxt[prev]  # viz: next


def go_first():
    global prev, cur
    if cur == -1:
        return
    prev = 0
    cur = nxt[0]  # viz: first


def main():
    global prev, cur
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    last = 0
    for i in range(n):
        k = new_node(int(data[2 + i]))
        nxt[last] = k
        last = k
    prev, cur = 0, nxt[0]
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
