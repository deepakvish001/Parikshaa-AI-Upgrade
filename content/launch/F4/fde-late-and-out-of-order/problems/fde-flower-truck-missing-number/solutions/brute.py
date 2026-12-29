import json

NEVER = 10**9

for _ in range(int(input())):
    c = json.loads(input())
    events = c["events"]
    ticks = [i for i, e in enumerate(events) if len(e) == 1]
    first = {}
    for i, e in enumerate(events):
        if len(e) == 2:
            first.setdefault(e[1], i)
    asked, shown, ready = {}, {}, -1
    for n in range(1, max(first, default=0) + 1):
        came = first.get(n, NEVER)
        noticed = min(i for m, i in first.items() if m >= n)
        ask = skip = NEVER
        if noticed < came:
            since = events[noticed][0]
            ask = next((i for i in ticks if i > noticed and events[i][0] - since >= c["wait"]), NEVER)
            if ask < came:
                asked.setdefault(ask, []).append(n)
                skip = next((i for i in ticks if i > ask and events[i][0] - events[ask][0] >= c["give_up"]), NEVER)
        ready = max(ready, min(came, skip))
        if ready < NEVER and came < skip:
            shown.setdefault(ready, []).append(n)
    print(json.dumps({"asked": [[events[i][0], v] for i, v in sorted(asked.items())], "shown": [[events[i][0], v] for i, v in sorted(shown.items())]}, sort_keys=True))
