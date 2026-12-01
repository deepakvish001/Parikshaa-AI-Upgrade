import sys

# Wrong: a new action does not clear the redo stack. After undo, a new ball, then redo,
# the old undone ball comes back although that "future" no longer exists.
data = sys.stdin.read().split()
q = int(data[0])
score = wk = 0
undo_st, redo_st = [], []
out = []
i = 1


def apply(a, sign):
    global score, wk
    if a == 7:
        wk += sign
    else:
        score += sign * a


for _ in range(q):
    cmd = data[i]
    i += 1
    if cmd in ("run", "out"):
        a = int(data[i]) if cmd == "run" else 7
        if cmd == "run":
            i += 1
        apply(a, 1)
        undo_st.append(a)
    elif cmd == "undo":
        if undo_st:
            a = undo_st.pop()
            apply(a, -1)
            redo_st.append(a)
    else:
        if redo_st:
            a = redo_st.pop()
            apply(a, 1)
            undo_st.append(a)
    out.append(f"{score}/{wk}")
print("\n".join(out))
