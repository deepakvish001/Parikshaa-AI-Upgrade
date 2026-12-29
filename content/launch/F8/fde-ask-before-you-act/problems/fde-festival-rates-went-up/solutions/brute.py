import json
from fractions import Fraction


def new_price(price, rule):
    exact = Fraction(price * (100 + rule["percent"]), 100)
    low = int(exact / rule["step"]) * rule["step"]
    high = low + rule["step"]
    best = high if high - exact <= exact - low else low
    return best or rule["step"]


for _ in range(int(input())):
    case = json.loads(input())
    sheet = {r["sku"]: r["price"] for r in case["rows"]}
    changes = []
    for r in sorted(case["rows"], key=lambda r: r["sku"]):
        if r["group"] == case["rule"]["group"]:
            p = new_price(r["price"], case["rule"])
            if p != r["price"]:
                changes.append({"sku": r["sku"], "old": r["price"], "new": p})
    biggest = None
    for c in changes:
        gap = abs(c["new"] - c["old"])
        if all(gap > abs(d["new"] - d["old"]) or (gap == abs(d["new"] - d["old"]) and c["sku"] <= d["sku"]) for d in changes):
            biggest = c["sku"]
    for act in case["between"]:
        if act[0] == "set":
            sheet[act[1]] = act[3]
        elif act[1] in sheet:
            del sheet[act[1]]
    written = [c["sku"] for c in changes if c["sku"] in sheet and sheet[c["sku"]] == c["old"]]
    skipped = [c["sku"] for c in changes if c["sku"] not in written]
    for c in changes:
        if c["sku"] in written:
            sheet[c["sku"]] = c["new"]
    print(json.dumps({"dry": {"changes": changes, "biggest": biggest}, "early": 0, "real": {"written": written, "skipped": skipped}, "sheet": sheet}, sort_keys=True))
