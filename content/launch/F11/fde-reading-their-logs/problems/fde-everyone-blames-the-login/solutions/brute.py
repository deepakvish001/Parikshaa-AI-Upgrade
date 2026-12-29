import json


def sec(s):
    return int(s[:2]) * 3600 + int(s[3:5]) * 60 + int(s[6:])


def look(case):
    rows = [r for r in case["lines"] if [r["service"], r["text"]] not in case["usual"]]
    if not rows:
        return None
    best, size = None, 0
    for r in rows:
        same = [q for q in rows if q["service"] == r["service"] and q["text"] == r["text"]]
        if len(same) > size:
            best, size = r, len(same)
    marked = [r is best for r in rows]
    times = [sec(r["at"]) for r in rows]
    changed = True
    while changed:
        changed = False
        for i, a in enumerate(rows):
            if not marked[i]:
                continue
            for j, b in enumerate(rows):
                gap = times[i] - times[j]
                if not marked[j] and 0 <= gap <= case["reach"]:
                    if b["service"] == a["service"] or b["service"] in case["calls"].get(a["service"], []):
                        marked[j] = changed = True
    early = rows[marked.index(True)]
    return {"loudest": {"service": best["service"], "text": best["text"], "lines": size}, "first": early}


for _ in range(int(input())):
    print(json.dumps(look(json.loads(input())), sort_keys=True))
