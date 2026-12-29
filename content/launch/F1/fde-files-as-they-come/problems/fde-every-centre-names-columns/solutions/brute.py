import json
import re


def words(name):
    return re.findall(r"[a-z0-9]+", name.lower())


def look(names, header, rows):
    where = {}
    for field, others in names.items():
        where[field] = [i for i, cell in enumerate(header) if any(words(cell) == words(o) for o in [field] + others)]
    taken = [i for places in where.values() for i in places]
    out = {
        "missing": sorted(f for f in where if len(where[f]) == 0),
        "twice": sorted(f for f in where if len(where[f]) > 1),
        "unknown": [c for i, c in enumerate(header) if i not in taken and words(c)],
        "rows": [],
    }
    if not out["missing"] and not out["twice"]:
        for row in rows:
            out["rows"].append({f: row[where[f][0]] for f in where})
    return out


for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps(look(case["names"], case["header"], case["rows"]), sort_keys=True))
