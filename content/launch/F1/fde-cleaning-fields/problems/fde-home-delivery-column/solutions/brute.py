import json


def one(cell):
    if cell is True or cell is False:
        return cell
    if isinstance(cell, int):
        return {1: True, 0: False}.get(cell)
    if cell is None:
        return None
    word = "".join(cell.casefold().split(" ")) if " " not in cell.strip(" ") else "?"
    for good in ("yes", "y", "true", "1", "haan", "ha"):
        if word == good:
            return True
    for bad in ("no", "n", "false", "0", "nahi", "nahin"):
        if word == bad:
            return False
    return None


for _ in range(int(input())):
    print(json.dumps({"wants": [one(c) for c in json.loads(input())["cells"]]}, sort_keys=True))
