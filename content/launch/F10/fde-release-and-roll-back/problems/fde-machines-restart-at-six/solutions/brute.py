import json

for _ in range(int(input())):
    c = json.loads(input())
    m, now, lim = c["machine"], c["now"], c["limits"]
    complaints = []
    if not m["set_up"]:
        complaints.append(("starting", False))
        if now > m["started"] + lim["start"]:
            complaints.append(("never started", True))
    elif m["beat"] is None or now > m["beat"] + lim["beat"]:
        complaints.append(("stuck", True))
    if m["leaving"]:
        complaints.append(("leaving", False))
    names = []
    for name in sorted(m["links"]):
        link = m["links"][name]
        if not link["must"]:
            continue
        if link["ok_at"] is None or now > link["ok_at"] + lim["link"]:
            names.append(name)
            complaints.append((name, False))
    print(json.dumps({"alive": not any(c[1] for c in complaints), "ready": not complaints, "waits_for": names}, sort_keys=True))
