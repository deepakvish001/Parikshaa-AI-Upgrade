import json


def plain(text):
    left, _, right = text.partition(".")
    left = left.lstrip("0")
    right = right.rstrip("0")
    return left + "." + right


def cell(row, name):
    v = row.get(name)
    return "" if v is None else v.strip()


def work(case):
    fields, day, rows = case["fields"], case["day"], case["rows"]
    old = set()
    for f in fields:
        for name in f["names"][:-1]:
            if any(cell(r, name) for r in rows):
                old.add(name)
    conflicts, late = [], []
    for i, r in enumerate(rows, 1):
        for f in fields:
            if day > f["old_until"]:
                if not cell(r, f["names"][-1]) and any(cell(r, x) for x in f["names"]):
                    late.append([i, f["field"]])
                continue
            clash = False
            for a in f["names"]:
                for b in f["names"]:
                    x, y = cell(r, a), cell(r, b)
                    if x and y and (plain(x) != plain(y) if f["number"] else x != y):
                        clash = True
            if clash:
                conflicts.append([i, f["field"]])
    out = []
    for i, r in enumerate(rows, 1):
        if any(c[0] == i for c in conflicts):
            continue
        rec = {"row": i}
        for f in fields:
            rec[f["field"]] = None
            for name in f["names"] if day <= f["old_until"] else f["names"][-1:]:
                if cell(r, name):
                    rec[f["field"]] = cell(r, name)
        out.append(rec)
    return {"rows": out, "conflicts": conflicts, "late": late, "old_names": sorted(old)}


for _ in range(int(input())):
    print(json.dumps(work(json.loads(input())), sort_keys=True))
