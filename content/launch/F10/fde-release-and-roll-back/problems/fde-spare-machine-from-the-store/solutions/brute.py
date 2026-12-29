import json

for _ in range(int(input())):
    c = json.loads(input())
    safe = {}
    for m in c["machines"]:
        safe[m["name"]] = set(m["reads"]) if m["fallback"] is None else set(m["reads"]) & set(m["fallback"])
    here = sorted(m["name"] for m in c["machines"] if not m["seen"] > c["away_days"])
    away = sorted(set(safe) - set(here))
    common = set(c["server"])
    for name in here:
        common &= safe[name]
    write = max(common) if common else None
    held = []
    for f in sorted(c["server"]):
        if write is None or f > write:
            held.insert(0, [f, [name for name in here if f not in safe[name]]])
    late = [] if write is None else [name for name in away if write not in safe[name]]
    print(json.dumps({"write": write, "held_back": held, "before_return": late}, sort_keys=True))
