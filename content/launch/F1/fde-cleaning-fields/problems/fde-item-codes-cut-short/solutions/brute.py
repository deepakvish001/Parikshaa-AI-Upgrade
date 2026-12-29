import json
import re


def one(cell, width):
    text = re.sub(r"^ +| +$", "", str(cell))
    m = re.fullmatch(r"([0-9]+)(\.0)?", text)
    if m is None:
        return text
    digits = m.group(1)
    while len(digits) < width:
        digits = "0" + digits
    return digits


for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps({"codes": [one(c, case["width"]) for c in case["cells"]]}, sort_keys=True))
