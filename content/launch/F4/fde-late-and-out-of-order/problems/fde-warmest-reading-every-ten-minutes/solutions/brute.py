import json

for _ in range(int(input())):
    c = json.loads(input())
    ms, size, wait = c["messages"], c["size"], c["wait"]
    good = [m["made"] - m["at"] <= c["ahead"] for m in ms]
    fate = []
    for i, m in enumerate(ms):
        if not good[i]:
            fate.append("clock")
            continue
        newest = max(ms[j]["made"] for j in range(i + 1) if good[j])
        end = (m["made"] // size + 1) * size
        fate.append("late" if newest - wait >= end else "in")
    last = max([m["made"] for m, g in zip(ms, good) if g], default=-1)
    rows, still = [], []
    for start in sorted({m["made"] - m["made"] % size for m in ms}):
        temps = [m["temp"] for m, f in zip(ms, fate) if f == "in" and start <= m["made"] < start + size]
        if temps and last - wait >= start + size:
            rows.append({"start": start, "count": len(temps), "warmest": sorted(temps)[-1]})
        elif temps:
            still.append(start)
    print(json.dumps({"rows": rows, "open": still, "late": [m["id"] for m, f in zip(ms, fate) if f == "late"], "clock": [m["id"] for m, f in zip(ms, fate) if f == "clock"]}, sort_keys=True))
