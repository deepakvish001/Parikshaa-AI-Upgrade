import json


def story(c):
    table = {(r["meter"], r["day"]): (r["kwh"], r["by"]) for r in c["rows"]}
    left, puts = [], 0
    for a in c["archive"]:
        key = (a["meter"], a["day"])
        mine = [w for w in c["beside"] if (w["meter"], w["day"]) == key]
        for look in range(1, 100):
            seen = table.get(key)
            after = [w for w in mine if w["look"] == look]
            if after:
                table[key] = (after[-1]["kwh"], after[-1]["by"])
            if seen is not None and seen[1] == "live":
                left.append(list(key))
                break
            puts += 1
            if not after:
                table[key] = (a["kwh"], "archive")
                break
    return {"left": left, "puts": puts, "table": [[k[0], k[1], v[0], v[1]] for k, v in sorted(table.items())]}


for _ in range(int(input())):
    print(json.dumps(story(json.loads(input())), sort_keys=True))
