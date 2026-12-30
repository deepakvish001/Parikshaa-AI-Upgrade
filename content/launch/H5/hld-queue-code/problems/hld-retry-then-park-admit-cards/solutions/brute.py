q = int(input())
first, cap, tries = [int(x) for x in input().split()]
waits = [first]
while len(waits) < tries:
    waits.append(min(cap, 2 * waits[-1]))
waiting, out, history, parked = [], [], {}, []
for _ in range(q - 1):
    w = input().split()
    now = int(w[1])
    if w[0] == "add":
        history[w[2]] = ""
        waiting.append([now, w[2]])
    elif w[0] == "take":
        best = None
        for card in waiting:
            if card[0] <= now and (best is None or card[0] < best[0]):
                best = card
        if best:
            waiting.remove(best)
            out.append(best[1])
        print("try", best[1] if best else "-")
    elif w[0] == "parked":
        print("parked", " ".join(parked) or "-")
    elif w[0] == "again":
        for name in parked:
            history[name] = ""
            waiting.append([now, name])
        parked = []
    elif out:
        name = out.pop(0)
        history[name] += w[0][0]
        if w[0] == "wrong" or history[name] == "b" * tries:
            parked.append(name)
        elif w[0] == "busy":
            waiting.append([now + waits[len(history[name]) - 1], name])
