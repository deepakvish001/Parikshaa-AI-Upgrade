import json
from datetime import date


def as_date(y, m, d):
    try:
        return date(y, m, d)
    except ValueError:
        return None


def search(text, years, good):
    d, m, y = text.split("/")
    if len(y) == 4:
        return date(int(y), int(m), int(d))
    for year in years:
        if year % 100 == int(y):
            found = as_date(year, int(m), int(d))
            if found and good(found):
                return found


for _ in range(int(input())):
    case = json.loads(input())
    today = date.fromisoformat(case["today"])
    out = []
    for x in case["machines"]:
        b = search(x["bought"], range(today.year, today.year - 201, -1), lambda v: v <= today)
        e = x["insured_until"] and search(x["insured_until"], range(b.year, b.year + 201), lambda v: v >= b)
        out.append({"id": x["id"], "bought": str(b), "insured_until": str(e) if e else None, "insured": bool(e) and (e - today).days >= 0})
    print(json.dumps(out, sort_keys=True))
