import sys

# The pile is a stack on two parallel lists: vals[i] is the weight of the i-th parcel from the bottom,
# mins[i] is the lightest weight among vals[0..i]. The top is the last cell.
vals = []
mins = []
# hist is a stack of changes that can still be undone: ("push", w) or ("pop", w).
hist = []


def put_on_top(w):
    low = w if not mins else min(w, mins[-1])
    vals.append(w)
    mins.append(low)


def push_parcel(w):
    put_on_top(w)
    hist.append(("push", w))  # viz: push


def pop_parcel():
    if not vals:
        return  # an empty pile: nothing happens and nothing is recorded
    w = vals.pop()
    mins.pop()
    hist.append(("pop", w))  # viz: pop


def undo_last():
    # Cancels the newest change that is still in hist. Returns its kind, or "" if there was none.
    if not hist:
        return ""  # nothing to undo
    kind, w = hist.pop()
    vals.clear()  # rebuild the pile from the changes that are left
    mins.clear()
    for k, x in hist:
        if k == "push":
            put_on_top(x)
        else:
            vals.pop()
            mins.pop()
    return kind  # viz: undo


def lightest():
    if not vals:
        return -1
    return mins[-1]


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    pos = 1
    out = []
    for _ in range(q):
        c = data[pos]
        pos += 1
        if c == b"+":
            push_parcel(int(data[pos]))
            pos += 1
        elif c == b"-":
            pop_parcel()
        elif c == b"u":
            undo_last()
        else:
            ans = lightest()
            out.append("EMPTY" if ans == -1 else str(ans))  # viz: ask
    sys.stdout.write("\n".join(out) + ("\n" if out else ""))


main()
