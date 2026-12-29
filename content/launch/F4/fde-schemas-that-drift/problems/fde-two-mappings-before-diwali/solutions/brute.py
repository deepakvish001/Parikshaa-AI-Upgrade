import json


def run(mapping, row):
    out = {}
    for field, rule in mapping.items():
        value = row.get(rule["from"])
        for step in rule["steps"]:
            if value is None:
                break
            if step == "trim":
                value = value.strip()
            elif step == "upper":
                value = value.upper()
            elif step == "whole":
                value = int(value) if value != "" and all(c in "0123456789" for c in value) else None
            else:
                value = step["swap"].get(value, value)
        out[field] = value
    return out


def letter(a, b):
    sa, sb = json.dumps(a), json.dumps(b)
    none = ('""', "null")
    if sa in none and sb in none or sa == sb:
        return "."
    return "L" if sb in none else "G" if sa in none else "O"


def work(old, new, rows):
    both = [f for f in sorted(old) if f in new]
    harmless, changed = [], []
    for f in both:
        a = [run(old, r)[f] for r in rows]
        b = [run(new, r)[f] for r in rows]
        marks = "".join(letter(x, y) for x, y in zip(a, b))
        if marks.strip(".") == "":
            if json.dumps(old[f], sort_keys=True) != json.dumps(new[f], sort_keys=True):
                harmless.append(f)
            continue
        i = marks.find("L")
        if i < 0:
            i = len(marks) - len(marks.lstrip("."))
        changed.append({"field": f, "lost": marks.count("L"), "gained": marks.count("G"), "other": marks.count("O"), "row": i + 1, "before": a[i], "after": b[i]})
    changed.sort(key=lambda c: c["lost"] + c["gained"] + c["other"], reverse=True)
    changed.sort(key=lambda c: c["lost"], reverse=True)
    return {"added": [f for f in sorted(new) if f not in old], "gone": [f for f in sorted(old) if f not in new], "harmless": harmless, "changed": changed}


for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps(work(case["old"], case["new"], case["rows"]), sort_keys=True))
