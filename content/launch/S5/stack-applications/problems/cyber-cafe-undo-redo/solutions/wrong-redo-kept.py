# WRONG: a new edit does not clear the redo stack. After an undo and a new edit, R brings back the
# undone edit on top of the new text, which no real editor does.
import sys

# The text is a stack of letters on an array: buf[0..size-1] is the text. Cells at size and beyond
# are not part of the text, but their old letters are kept, because an undo of a delete brings them back.
buf = []
size = 0
# Two stacks of edits. An edit is ("T", letter typed, letter it covered) or ("D", how many deleted).
undo_stack = []
redo_stack = []


def put(c):
    # Write c at position size and grow the text by one. Return the letter that was there before ("" if none).
    global size
    old = ""
    if size < len(buf):
        old = buf[size]
        buf[size] = c
    else:
        buf.append(c)
    size += 1
    return old


def type_char(c):
    old = put(c)
    undo_stack.append(("T", c, old))  # BUG: the redo stack is not cleared


def delete_last(k):
    global size
    d = min(k, size)
    if d == 0:
        return  # nothing to delete: not an edit
    size -= d  # the letters stay in buf; they are just outside the text now
    undo_stack.append(("D", d, ""))  # BUG: the redo stack is not cleared


def undo():
    global size
    if not undo_stack:
        return
    e = undo_stack.pop()
    if e[0] == "T":
        size -= 1
        buf[size] = e[2]  # put back the letter the typing covered
    else:
        size += e[1]  # the deleted letters are still in buf, untouched
    redo_stack.append(e)


def redo():
    global size
    if not redo_stack:
        return
    e = redo_stack.pop()
    if e[0] == "T":
        put(e[1])
    else:
        size -= e[1]
    undo_stack.append(e)


def char_at(p):
    if p > size:
        return "-"
    return buf[p - 1]


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    pos = 1
    out = []
    for _ in range(q):
        c = data[pos]
        pos += 1
        if c == b"T":
            type_char(data[pos].decode())
            pos += 1
        elif c == b"D":
            delete_last(int(data[pos]))
            pos += 1
        elif c == b"U":
            undo()
        elif c == b"R":
            redo()
        else:
            ans = char_at(int(data[pos]))
            pos += 1
            out.append(ans)
    sys.stdout.write("\n".join(out) + ("\n" if out else ""))


main()
