import sys

# WRONG: treats an undo as one more change and records its opposite in the history.
# Then a second undo cancels the first undo (like a toggle) instead of cancelling the change before it:
# after "+ 5", "+ 3", "u", "u" the pile is [5, 3] again instead of empty.
vals, mins, hist = [], [], []


def put_on_top(w):
    mins.append(w if not mins else min(w, mins[-1]))
    vals.append(w)


def take_top():
    mins.pop()
    return vals.pop()


data = sys.stdin.read().split()
q = int(data[0])
pos = 1
out = []
for _ in range(q):
    c = data[pos]
    pos += 1
    if c == "+":
        w = int(data[pos])
        pos += 1
        put_on_top(w)
        hist.append(("+", w))
    elif c == "-":
        if vals:
            hist.append(("-", take_top()))
    elif c == "u":
        if hist:
            kind, w = hist.pop()
            if kind == "+":
                take_top()
                hist.append(("-", w))  # BUG: the undo itself becomes undoable
            else:
                put_on_top(w)
                hist.append(("+", w))  # BUG
    else:
        out.append(str(mins[-1]) if vals else "EMPTY")
print("\n".join(out))
