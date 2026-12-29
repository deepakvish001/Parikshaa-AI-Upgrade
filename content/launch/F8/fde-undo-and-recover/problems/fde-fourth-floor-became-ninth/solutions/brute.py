import json


def story(case):
    record = dict(case["record"]["fields"])
    version, seen, change = case["record"]["version"], case["seen"], case["change"]
    saves = []
    out = None
    for look in (1, 2, 3):
        missing = [k for k in change if k not in record or record[k] != change[k]]
        moved = {k: record.get(k) for k in seen if record.get(k) != seen[k]}
        read = version
        for e in case["edits"]:
            if e["after"] == look:
                record.update(e["set"])
                version += 1
        if not missing:
            out = ("already", {})
        elif moved:
            out = ("look again", moved)
        else:
            saves.append(read)
            if read == version:
                record.update(change)
                out = ("saved", {})
            elif look == 3:
                out = ("busy", {})
        if out:
            return {"answer": {"result": out[0], "now": out[1]}, "gets": look, "saves": saves, "fields": record}


for _ in range(int(input())):
    print(json.dumps(story(json.loads(input())), sort_keys=True))
