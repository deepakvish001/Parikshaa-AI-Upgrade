import json
from decimal import Decimal, ROUND_HALF_UP

DIGITS = "0123456789"


def want(ok):
    if not ok:
        raise ValueError


def text(u, k):
    v = u[k]
    want(isinstance(v, str) and v != "")
    return v


def config(u):
    v = text(u, "config").upper()
    if v[0] == "1" and v[1:].lstrip(" ") == "RK":
        return 0
    want(v[0] in DIGITS[1:] and v[1:].lstrip(" ") == "BHK")
    return int(v[0])


def area(u):
    want(type(u["area"]) is int and u["area"] > 0)
    return u["area"]


def area_unit(u):
    want(u["area_unit"] in ("SQFT", "SQM"))
    return Decimal(1) if u["area_unit"] == "SQFT" else Decimal("10.764")


def price(u):
    if u["price_lakh"] is None:
        return None
    whole, point, rest = text(u, "price_lakh").partition(".")
    want(whole != "" and all(c in DIGITS for c in whole + rest))
    want((point == "" and rest == "") or len(rest) in (1, 2))
    return int(Decimal(u["price_lakh"]) * 100000 * 100)


def stat(u):
    for name, codes in (("available", ["AV"]), ("held", ["BK"]), ("sold", ["SD", "RG"])):
        if u["stat"] in codes:
            return name
    raise ValueError


def possession(u):
    v = text(u, "possession")
    if v == "RTM":
        return "now"
    want(len(v) == 7 and v[2] == "/" and all(c in DIGITS for c in v[:2] + v[3:]))
    want(1 <= int(v[:2]) <= 12)
    return v[3:] + "-" + v[:2]


STEPS = {"prj": lambda u: text(u, "prj"), "unit_no": lambda u: text(u, "unit_no"), "config": config, "area": area,
         "area_unit": area_unit, "price_lakh": price, "stat": stat, "possession": possession}

for _ in range(int(input())):
    unit = json.loads(input())
    got, bad = {}, []
    for name, step in STEPS.items():
        try:
            got[name] = step(unit)
        except (KeyError, ValueError):
            bad.append(name)
    if bad:
        print(json.dumps({"problems": sorted(bad)}))
        continue
    sqft = int((got["area"] * got["area_unit"]).quantize(Decimal(1), ROUND_HALF_UP))
    print(json.dumps({"listing": {"ref": got["prj"] + "/" + got["unit_no"], "bedrooms": got["config"], "area_sqft": sqft,
                                  "price_paise": got["price_lakh"], "status": got["stat"], "ready_from": got["possession"]}}, sort_keys=True))
