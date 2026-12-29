import json
import re

STATUS = {"AV": "available", "BK": "held", "SD": "sold", "RG": "sold"}


def to_listing(unit):
    def match(name, pattern):
        value = unit.get(name)
        return re.fullmatch(pattern, value) if isinstance(value, str) else None

    out = {}
    problems = [name for name in ("prj", "unit_no") if not unit.get(name)]
    if not problems:
        out["ref"] = unit["prj"] + "/" + unit["unit_no"]

    config = match("config", r"(?i:([1-9]) *BHK|1 *RK)")
    if config:
        out["bedrooms"] = int(config[1] or 0)
    else:
        problems.append("config")

    area, area_unit = unit.get("area"), unit.get("area_unit")
    area_ok = isinstance(area, int) and area > 0
    if not area_ok:
        problems.append("area")
    if area_unit not in ("SQFT", "SQM"):
        problems.append("area_unit")
    elif area_ok:
        out["area_sqft"] = area if area_unit == "SQFT" else (area * 10764 + 500) // 1000

    price = match("price_lakh", r"([0-9]+)(?:\.([0-9]{1,2}))?")
    if price:
        out["price_paise"] = int(price[1] + (price[2] or "").ljust(2, "0")) * 100000
    elif "price_lakh" in unit and unit["price_lakh"] is None:
        out["price_paise"] = None
    else:
        problems.append("price_lakh")

    if unit.get("stat"):
        out["status"] = STATUS.get(unit["stat"], "available")
    else:
        problems.append("stat")

    month = match("possession", r"(0[1-9]|1[0-2])/([0-9]{4})")
    if month:
        out["ready_from"] = month[2] + "-" + month[1]
    elif unit.get("possession") == "RTM":
        out["ready_from"] = "now"
    else:
        problems.append("possession")
    return {"problems": problems} if problems else {"listing": out}


def main():
    for _ in range(int(input())):
        result = to_listing(json.loads(input()))
        if "problems" in result:
            result["problems"] = sorted(result["problems"])
        print(json.dumps(result, sort_keys=True))


main()
