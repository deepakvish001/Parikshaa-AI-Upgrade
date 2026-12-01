import sys

# SLOW (correct answers, too slow): keeps the real text as a list and really removes deleted letters,
# saving them in the edit so that undo can add them back. Undo and redo of a delete of n letters cost
# O(n) each: one D of 66000 letters undone and redone 120000 times is about 8 * 10^9 letter moves.
text, undo_s, redo_s = [], [], []
data = sys.stdin.read().split()
q = int(data[0])
pos = 1
out = []
for _ in range(q):
    c = data[pos]
    pos += 1
    if c == "T":
        ch = data[pos]
        pos += 1
        text.append(ch)
        undo_s.append(("T", ch))
        redo_s = []
    elif c == "D":
        k = int(data[pos])
        pos += 1
        d = min(k, len(text))
        if d:
            gone = text[len(text) - d:]
            del text[len(text) - d:]
            undo_s.append(("D", gone))
            redo_s = []
    elif c == "U":
        if undo_s:
            e = undo_s.pop()
            if e[0] == "T":
                text.pop()
            else:
                for ch in e[1]:
                    text.append(ch)
            redo_s.append(e)
    elif c == "R":
        if redo_s:
            e = redo_s.pop()
            if e[0] == "T":
                text.append(e[1])
            else:
                for _ in range(len(e[1])):
                    text.pop()
            undo_s.append(e)
    else:
        p = int(data[pos])
        pos += 1
        out.append(text[p - 1] if p <= len(text) else "-")
print("\n".join(out))
