import json


def apply_mapping(mapping, row):
    def whole(text, places):
        left, _, right = text.replace(",", "").partition(".")
        return int(left + right.ljust(places, "0"))

    def do(step, text):
        if step == "trim":
            return text.strip()
        if step == "upper":
            return text.upper()
        if step == "grams":
            return whole(text, 3)
        if step == "rupees":
            return whole(text, 2)
        return step["swap"].get(text, text)

    record, missing = {}, []
    for rule in mapping:
        column = rule["from"]
        if column not in row and column not in missing:
            missing.append(column)
        value = row.get(column, "")
        for step in sorted(rule["steps"], key=lambda s: s not in ("trim", "upper")):
            if value == "":
                break
            value = do(step, value)
        record[rule["to"]] = None if value == "" else value
    used = {rule["from"] for rule in mapping}
    return {"record": record, "missing": missing, "unused": sorted(set(row) - used)}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(apply_mapping(case["mapping"], case["row"]), sort_keys=True))


main()
