q = int(input())
history = []            # all changes in order: (key, value or None)
pile, pages, landed = [], [], set()
arrived, begin, cursor, ended, moved = [], None, 0, False, False


def play(changes):
    state = {}
    for number, (key, value) in enumerate(changes, 1):
        state.pop(key, None)
        if value is not None:
            state[key] = (number, value)
    return state


for _ in range(q):
    w = input().split()
    if w[0] in ("put", "del"):
        history.append((int(w[1]), int(w[2]) if w[0] == "put" else None))
        if moved:
            pile.append((len(history), *history[-1]))
    elif w[0] == "start":
        begin = len(history)
    elif w[0] == "read":
        state = play(history)
        keys = sorted(k for k in state if k > cursor)[:int(w[1])]
        pages.append([(state[k][0], k, state[k][1]) for k in keys])
        ended = ended or len(keys) < int(w[1])
        cursor = keys[-1] if keys else cursor
    elif w[0] == "land":
        landed.add(int(w[1]))
        pile += pages[int(w[1]) - 1]
    elif w[0] == "send":
        arrived.append(int(w[1]))
        pile.append((int(w[1]), *history[int(w[1]) - 1]))
    elif w[0] == "switch":
        if not ended or len(landed) < len(pages):
            print("copy not done")
            continue
        gone = [i for i in range(begin + 1, len(history) + 1) if i not in arrived]
        moved = not gone
        print("switched" if moved else "missing " + " ".join(map(str, gone)))
    elif moved:
        out = []
        for key in sorted({k for _, k, _ in pile}):
            value = max((n, v or 0) for n, k, v in pile if k == key)[1]
            if value:
                out.append(f"{key}={value}")
        print(" ".join(out) or "-")
    else:
        state = play(history)
        print(" ".join(f"{k}={state[k][1]}" for k in sorted(state)) or "-")
