import json


def whole(text):
    """The number, when text is made of the digits 0 to 9 only; otherwise None."""
    return int(text) if text and all(c in "0123456789" for c in text) else None


def row_faults(row):
    cell = {k: (row.get(k) or "").strip() for k in ("name", "class", "age", "phone")}
    faults = []
    if not cell["name"]:
        faults.append("no name")
    if not all(cell.values()):
        return ["no " + k for k in ("name", "class", "age", "phone") if not cell[k]]
    level = whole(cell["class"])
    if not cell["class"]:
        faults.append("no class")
    elif level is None or not 1 <= level <= 12:
        faults.append("class not 1 to 12")
        level = None
    age = whole(cell["age"])
    if not cell["age"]:
        faults.append("no age")
    elif age is None:
        faults.append("age not a number")
    if not cell["phone"]:
        faults.append("no phone")
    elif whole(cell["phone"]) is None or len(cell["phone"]) != 10:
        faults.append("phone not 10 digits")
    if level is not None and age is not None and not level + 4 <= age <= level + 8:
        faults.append("age does not fit class")
    return faults


def main():
    for _ in range(int(input())):
        print(json.dumps([row_faults(row) for row in json.loads(input())], sort_keys=True))


main()
