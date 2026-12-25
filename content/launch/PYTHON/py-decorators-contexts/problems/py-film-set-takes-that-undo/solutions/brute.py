import sys

lines = sys.stdin.read().split("\n")
steps = [x.split() for x in lines[1:int(lines[0]) + 1]]
match = {}
opened = []
for i, s in enumerate(steps):
    if s[0] in ("soft", "hard"):
        opened.append(i)
    elif s[0] == "end":
        match[opened.pop()] = i
history = []
out = []
active = []


def rebuild():
    state = {}
    for op in history:
        if op[0] == "put":
            state[op[1]] = state.get(op[1], []) + [op[2]]
        else:
            state.pop(op[1], None)
    return state


i = 0
while i < len(steps):
    s = steps[i]
    if s[0] in ("put", "drop"):
        history.append(s)
    elif s[0] == "see":
        items = rebuild().get(s[1])
        out.append("see %s %d %s" % (s[1], len(items), items[-1]) if items else "see %s -" % s[1])
    elif s[0] in ("soft", "hard"):
        active.append((s[0], s[1], len(history), match[i]))
    elif s[0] == "end":
        out.append("keep " + active.pop()[1])
    else:
        while active:
            kind, name, mark, close = active.pop()
            del history[mark:]
            out.append("undo " + name)
            if kind == "soft":
                i = close
                break
        else:
            out.append("lost")
            depth = 0
            start = i
            # skip to the end of the top level block that holds this step
            for a, b in match.items():
                if a < start < b:
                    i = max(i, b)
    i += 1
final = rebuild()
for key in sorted(final):
    out.append(key + " " + " ".join(final[key]))
out.append("total %d" % len(final))
print("\n".join(out))
