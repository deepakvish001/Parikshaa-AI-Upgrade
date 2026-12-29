import json


def play(lasts, events):
    given, out = [], []          # given: [order, number, agent, last time, back]
    for e in events:
        mine = [g for g in given if g[0] == e[1]]
        last = mine[-1] if mine else None
        if e[0] == "take":
            agent, now = e[2], e[3]
            running = last is not None and not last[4] and now - last[3] < lasts
            if running and last[2] != agent:
                out.append(None)
            elif running:
                last[3] = now
                out.append(last[1])
            else:
                given.append([e[1], len(mine) + 1, agent, now, False])
                out.append(len(mine) + 1)
        elif e[0] == "save":
            good = last is not None and last[1] == e[2] and not last[4]
            if good:
                last[3] = e[3]
            out.append(good)
        elif last is not None and last[1] == e[2]:
            last[4] = True
    return out


for _ in range(int(input())):
    c = json.loads(input())
    print(json.dumps(play(c["lasts"], c["events"]), sort_keys=True))
