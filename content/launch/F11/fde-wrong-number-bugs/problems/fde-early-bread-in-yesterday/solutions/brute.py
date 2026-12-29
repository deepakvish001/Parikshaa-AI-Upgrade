import json
import datetime


def seconds(text):
    day = datetime.date.fromisoformat(text[:10]).toordinal()
    return day * 86400 + int(text[11:13]) * 3600 + int(text[14:16]) * 60 + int(text[17:19])


for _ in range(int(input())):
    case = json.loads(input())
    out = {}
    a = datetime.date.fromisoformat(case["first"]).toordinal()
    z = datetime.date.fromisoformat(case["last"]).toordinal()
    for b in case["branches"]:
        rows = []
        wall = [(seconds(x["at"]) + b["clock"] * 60, x["paise"]) for x in case["bills"] if x["branch"] == b["name"]]
        for day in range(a, z + 1):
            begins = day * 86400 + b["day_starts"] * 60
            mine = sorted(x for x in wall if begins <= x[0] < begins + 86400)
            minute = mine[0][0] % 86400 // 60 if mine else None
            rows.append({
                "day": str(datetime.date.fromordinal(day)),
                "bills": len(mine),
                "paise": sum(p for _, p in mine),
                "opened": None if minute is None else "%02d:%02d" % divmod(minute, 60),
            })
        out[b["name"]] = rows
    print(json.dumps(out, sort_keys=True))
