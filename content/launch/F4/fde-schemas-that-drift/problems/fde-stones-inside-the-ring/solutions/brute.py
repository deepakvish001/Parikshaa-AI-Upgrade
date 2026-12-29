import json


def work(name, records):
    done = {}
    waiting = [(name, [({"_id": r["id"], "_parent": None}, dict(r)) for r in records])]
    while waiting:
        table, rows = waiting.pop()
        if not rows:
            continue
        settled = []
        while True:
            left = [c for _, cells in rows for c in cells if c not in settled]
            if not left:
                break
            col = left[0]
            held = [(keys, cells, cells[col]) for keys, cells in rows if cells.get(col) is not None]
            if any(isinstance(v, list) for _, _, v in held):
                child = []
                for keys, cells, v in held:
                    if v == {}:
                        continue
                    for i, item in enumerate(v if isinstance(v, list) else [v], 1):
                        body = dict(item) if isinstance(item, dict) else {"value": item}
                        child.append(({"_id": "%s/%d" % (keys["_id"], i), "_parent": keys["_id"]}, body))
                waiting.append((table + "." + col, child))
                for _, cells in rows:
                    cells.pop(col, None)
            elif any(isinstance(v, dict) for _, _, v in held):
                for _, cells, v in held:
                    if isinstance(v, dict):
                        del cells[col]
                        for k, x in v.items():
                            cells[col + "." + k] = x
                settled.append(col)
            elif not held:
                for _, cells in rows:
                    cells.pop(col, None)
            else:
                settled.append(col)
        names = {c for _, cells in rows for c in cells if cells[c] is not None}
        done[table] = [{**keys, **{c: cells.get(c) for c in names}} for keys, cells in rows]
    return done


for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps(work(case["name"], case["records"]), sort_keys=True))
