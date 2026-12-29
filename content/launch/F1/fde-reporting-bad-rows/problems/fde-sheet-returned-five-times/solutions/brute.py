import json
import re


def faults(row):
    cell = {k: re.sub(r"^ +| +$", "", row[k]) if row.get(k) is not None else "" for k in ("name", "class", "age", "phone")}
    good_class = re.fullmatch(r"0*([1-9]|1[0-2])", cell["class"]) is not None
    good_age = re.fullmatch(r"[0-9]+", cell["age"]) is not None
    fits = True
    if good_class and good_age:
        fits = int(cell["age"]) - int(cell["class"]) in (4, 5, 6, 7, 8)
    table = [
        ("no name", cell["name"] == ""),
        ("no class", cell["class"] == ""),
        ("class not 1 to 12", cell["class"] != "" and not good_class),
        ("no age", cell["age"] == ""),
        ("age not a number", cell["age"] != "" and not good_age),
        ("no phone", cell["phone"] == ""),
        ("phone not 10 digits", cell["phone"] != "" and re.fullmatch(r"[0-9]{10}", cell["phone"]) is None),
        ("age does not fit class", not fits),
    ]
    return [name for name, yes in table if yes]


for _ in range(int(input())):
    print(json.dumps([faults(r) for r in json.loads(input())], sort_keys=True))
