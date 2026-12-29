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
    # TODO: run both versions over the rows and sort out the differences
    return {"added": [], "gone": [], "harmless": [], "changed": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(compare_mappings(case["old"], case["new"], case["rows"]), sort_keys=True))


main()
