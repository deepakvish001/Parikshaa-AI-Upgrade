def replay(events, low, high, target, keep):
    """The limit and the names of the open calls after the events (kind, time, name)."""
    limit, good, last_cut = low, 0, -1
    begun = {}
    for place, (kind, now, name) in enumerate(events):
        if kind == "ask":
            begun[name] = (place, now)
            continue
        busy = 2 * len(begun) >= limit
        since, at = begun.pop(name)
        if since < last_cut:
            continue
        if now - at > target:
            limit, good, last_cut = max(low, limit * keep // 100), 0, place
        elif busy:
            good += 1
            if good == limit:
                limit, good = min(high, limit + 1), 0
    return limit, begun


q = int(input())
settings = [int(x) for x in input().split()]
events, sent = [], set()
for _ in range(q - 1):
    kind, now, name = input().split()
    if kind == "back":
        if name in sent:
            events.append((kind, int(now), name))
        continue
    limit, begun = replay(events, *settings)
    if len(begun) < limit:
        sent.add(name)
        events.append((kind, int(now), name))
        print(name, "sent")
    else:
        print(name, "refused")
