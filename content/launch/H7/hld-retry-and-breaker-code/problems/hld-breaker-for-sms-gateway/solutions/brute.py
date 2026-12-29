def replay(events, limit, rest, probes):
    """The answers of all asks, from a list of (kind, time, name), with the state in plain variables."""
    state, bad, opened, given, good = "closed", 0, 0, 0, 0
    valid = set()
    sent, out = set(), []
    for kind, now, name in events:
        if kind == "ask":
            if state == "open" and now - opened >= rest:
                state, given, good, valid = "half", 0, 0, set()
            yes = state == "closed" or (state == "half" and given < probes)
            if yes:
                given += 1
                valid.add(name)
                sent.add(name)
            out.append(name + (" sent" if yes else " refused"))
        elif name in valid:
            valid.remove(name)
            if state == "closed":
                bad = 0 if kind == "ok" else bad + 1
                if bad == limit:
                    state, opened, valid = "open", now, set()
            elif kind == "bad":
                state, opened, valid = "open", now, set()
            else:
                good += 1
                if good == probes:
                    state, bad, valid = "closed", 0, set()
    return out


q = int(input())
settings = [int(x) for x in input().split()]
events = []
for _ in range(q - 1):
    kind, now, name = input().split()
    events.append((kind, int(now), name))
print("\n".join(replay(events, *settings)))
