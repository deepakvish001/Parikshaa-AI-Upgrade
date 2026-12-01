import sys

# An action is a number: 0..6 = that many runs, 7 = a wicket.
OUT = 7
score = 0
wk = 0
undo_st = []  # actions that can be undone; the last one is the newest
redo_st = []  # actions that were undone and can be done again


def apply(a, sign):
    # Do the action (sign = 1) or reverse it (sign = -1).
    global score, wk
    if a == OUT:
        wk += sign
    else:
        score += sign * a


def new_action(a):
    global redo_st
    apply(a, 1)
    undo_st.append(a)
    redo_st = []  # viz: do


def undo():
    if not undo_st:
        return  # viz: none
    a = undo_st.pop()
    apply(a, -1)
    redo_st.append(a)  # viz: undo


def redo():
    if not redo_st:
        return  # viz: none
    a = redo_st.pop()
    apply(a, 1)
    undo_st.append(a)  # viz: redo


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    i = 1
    for _ in range(q):
        cmd = data[i]
        i += 1
        if cmd == b"run":
            new_action(int(data[i]))
            i += 1
        elif cmd == b"out":
            new_action(OUT)
        elif cmd == b"undo":
            undo()
        else:
            redo()
        out.append(f"{score}/{wk}")
    sys.stdout.write("\n".join(out) + "\n")


main()
