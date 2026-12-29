import json


def run(mapping, row):
    """Given: what one mapping makes of one row."""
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
                value = int(value) if value.isascii() and value.isdigit() else None
            else:
                value = step["swap"].get(value, value)
        out[field] = value
    return out


def compare_mappings(old, new, rows):
    def nothing(value):
        return value in (None, "")

    was = [run(old, row) for row in rows]
    now = [run(new, row) for row in rows]
    harmless, changed = [], []
    for field in sorted(old.keys() & new.keys()):
        counts = {"lost": 0, "gained": 0, "other": 0}
        first = {}
        for i in range(len(rows)):
            a, b = was[i][field], now[i][field]
            if a == b or (nothing(a) and nothing(b)):
                continue
            kind = "lost" if nothing(b) else "gained" if nothing(a) else "other"
            counts[kind] += 1
            first.setdefault("any", i)
            first.setdefault(kind, i)
        if first:
            i = first.get("lost", first["any"])
            changed.append({"field": field, **counts, "row": i + 1, "before": was[i][field], "after": now[i][field]})
        elif old[field] != new[field]:
            harmless.append(field)
    changed.sort(key=lambda c: (-c["lost"], -(c["lost"] + c["gained"] + c["other"]), c["field"]))
    return {
        "added": sorted(new.keys() - old.keys()),
        "gone": sorted(old.keys() - new.keys()),
        "harmless": harmless,
        "changed": changed,
    }


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(compare_mappings(case["old"], case["new"], case["rows"]), sort_keys=True))


main()
