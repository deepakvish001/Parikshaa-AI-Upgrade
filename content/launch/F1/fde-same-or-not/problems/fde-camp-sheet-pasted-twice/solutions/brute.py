import json
import re


def tidy(value):
    return re.sub(r"\s+", " ", "" if value is None else value).strip().lower()


def ten(value):
    found = re.sub(r"[^0-9]", "", "" if value is None else str(value))
    return found[len(found) - 10:] if len(found) > 9 else None


def alike(a, b):
    if ten(a["phone"]) is None or tidy(a["name"]) == "":
        return False
    return ten(a["phone"]) == ten(b["phone"]) and tidy(a["name"]) == tidy(b["name"]) and tidy(a["camp"]) == tidy(b["camp"])


for _ in range(int(input())):
    rows = json.loads(input())["rows"]
    kinds = []
    for i, row in enumerate(rows):
        if any(row == rows[j] for j in range(i)):
            kinds.append("pasted")
        elif any(alike(row, rows[j]) for j in range(i)):
            kinds.append("cleaned")
        else:
            kinds.append("kept")
    print(json.dumps({"pasted": kinds.count("pasted"), "cleaned": kinds.count("cleaned"), "kept": [i + 1 for i, k in enumerate(kinds) if k == "kept"]}, sort_keys=True))
