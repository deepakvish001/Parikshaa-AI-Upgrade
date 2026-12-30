def free_machines(log, gap, machines, now):
    """Reads the whole log and says which machines may be asked at this time."""
    pause = {m: gap for m in machines}
    start = {m: 0 for m in machines}
    out = set()
    for kind, when, m in log:
        if kind == "take":
            out.add(m)
        else:
            out.discard(m)
            pause[m] = gap if kind == "ok" else min(8 * gap, pause[m] * 2)
            start[m] = when + pause[m]
    return {m for m in machines if m not in out and start[m] <= now}


q = int(input())
gap, deep, limit = [int(x) for x in input().split()]
home, pages, log = {}, [], []
for _ in range(q - 1):
    w = input().split()
    if w[0] == "host":
        home[w[1]] = w[2]
    elif w[0] == "add":
        site = w[1].split("/")[0]
        if int(w[3]) > deep:
            print("deep")
        elif any(p["url"] == w[1] for p in pages):
            print("seen")
        elif sum(p["site"] == site for p in pages) >= limit:
            print("full")
        else:
            pages.append({"url": w[1], "site": site, "rank": int(w[2]), "state": "waits", "left": 0})
            print("queued")
    elif w[0] == "take":
        free = free_machines(log, gap, set(home.values()), int(w[1]))
        best = None
        for p in pages:
            if p["state"] == "waits" and home[p["site"]] in free and (best is None or p["rank"] > best["rank"]):
                best = p
        if best is None:
            print("-")
        else:
            best["state"], best["left"] = "out", len(log)
            log.append(("take", int(w[1]), home[best["site"]]))
            print(best["url"])
    else:
        gone = [p for p in pages if p["state"] == "out"]
        if gone:
            p = min(gone, key=lambda one: one["left"])
            p["state"] = "finished" if w[0] == "ok" else "waits"
            log.append((w[0], int(w[1]), home[p["site"]]))
