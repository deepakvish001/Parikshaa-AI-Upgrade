import sys

# The text is a doubly linked list in an array pool with two sentinels:
# node 0 is HEAD (before the first letter) and node 1 is TAIL (after the last letter).
# ch[k] is the letter of node k, prv[k] and nxt[k] are its links.
# cur is the node just LEFT of the cursor (HEAD when the cursor is at the start).
HEAD, TAIL = 0, 1
ch = ["", ""]
prv = [-1, HEAD]
nxt = [TAIL, -1]
cur = HEAD


def insert_char(c):
    # Put a new node between cur and the node after it; the cursor moves past it.
    global cur
    node = len(ch)
    ch.append(c)
    after = nxt[cur]
    prv.append(cur)
    nxt.append(after)
    nxt[cur] = node
    prv[after] = node
    cur = node  # viz: insert


def backspace():
    # Remove the node left of the cursor, if there is one (cur is not HEAD).
    global cur
    if cur == HEAD:
        return
    before = prv[cur]
    after = nxt[cur]
    nxt[before] = after
    prv[after] = before
    cur = before  # viz: back


def move_left():
    global cur
    if cur != HEAD:
        cur = prv[cur]  # viz: left


def move_right():
    global cur
    if nxt[cur] != TAIL:
        cur = nxt[cur]  # viz: right


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    pos = 1
    for _ in range(n):
        cmd = data[pos]
        pos += 1
        if cmd == b"I":
            insert_char(data[pos].decode())
            pos += 1
        elif cmd == b"B":
            backspace()
        elif cmd == b"L":
            move_left()
        else:
            move_right()
    letters = []
    k = nxt[HEAD]
    while k != TAIL:
        letters.append(ch[k])
        k = nxt[k]
    sys.stdout.write(("".join(letters) if letters else "EMPTY") + "\n")


main()
