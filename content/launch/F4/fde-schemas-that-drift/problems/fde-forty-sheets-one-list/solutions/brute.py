import json
from decimal import Decimal


def one(step, text):
    if isinstance(step, dict):
        for k, v in step["swap"].items():
            if k == text:
                return v
        return text
    if step == "trim":
        while text[:1] == " ":
            text = text[1:]
        while text[-1:] == " ":
            text = text[:-1]
        return text
    if step == "upper":
        return text.upper()
    if step == "grams":
        return int(Decimal(text) * 1000)
    return int(Decimal("".join(ch for ch in text if ch != ",")) * 100)


def work(case):
    mapping, row = case["mapping"], case["row"]
    values = [row[r["from"]] if r["from"] in row else "" for r in mapping]
    for k in range(6):
        for i, r in enumerate(mapping):
            if k < len(r["steps"]) and values[i] != "":
                values[i] = one(r["steps"][k], values[i])
    record = {}
    for r, v in zip(mapping, values):
        record[r["to"]] = None if v == "" else v
    missing = []
    for r in mapping:
        if r["from"] not in list(row) and r["from"] not in missing:
            missing.append(r["from"])
    wanted = [r["from"] for r in mapping]
    return {"record": record, "missing": missing, "unused": sorted(c for c in row if c not in wanted)}


for _ in range(int(input())):
    print(json.dumps(work(json.loads(input())), sort_keys=True))
