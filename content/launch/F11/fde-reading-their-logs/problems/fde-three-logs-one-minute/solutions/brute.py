import json


def month_days(y, m):
    return [31, 29 if y % 4 == 0 else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]


def later(y, m, d, minutes):
    minutes += 330
    if minutes >= 1440:
        minutes -= 1440
        d += 1
        if d > month_days(y, m):
            m, d = m + 1, 1
            if m > 12:
                y, m = y + 1, 1
    return y, m, d, minutes


def from_epoch(ts):
    s, ms = divmod(ts, 1000)
    days, s = divmod(s, 86400)
    y, m = 1970, 1
    while days >= (366 if y % 4 == 0 else 365):
        days -= 366 if y % 4 == 0 else 365
        y += 1
    while days >= month_days(y, m):
        days -= month_days(y, m)
        m += 1
    y, m, d, minutes = later(y, m, days + 1, s // 60)
    return "%04d-%02d-%02d %02d:%02d:%02d.%03d" % (y, m, d, minutes // 60, minutes % 60, s % 60, ms)


def has_time(x):
    return len(x) > 24 and all((c.isdigit() and c.isascii()) if p == "9" else c == p for c, p in zip(x, "99-99-9999 99:99:99,999 "))


def tell(case):
    bag = []
    for x in case["logs"]["gateway"]:
        row = json.loads(x)
        bag.append({"at": from_epoch(row["ts"]), "from": "gateway", "text": row["msg"], "more": 0})
    entry = None
    for x in case["logs"]["risk"]:
        if has_time(x):
            entry = {"at": x[6:10] + "-" + x[3:5] + "-" + x[0:2] + " " + x[11:19] + "." + x[20:23], "from": "risk", "text": x[24:], "more": 0}
            bag.append(entry)
        elif entry is not None:
            entry["more"] += 1
    for x in case["logs"]["link"]:
        y, m, d, minutes = later(int(x[0:4]), int(x[5:7]), int(x[8:10]), int(x[11:13]) * 60 + int(x[14:16]))
        bag.append({"at": "%04d-%02d-%02d %02d:%02d:%s.000" % (y, m, d, minutes // 60, minutes % 60, x[17:19]), "from": "link", "text": x[21:], "more": 0})
    bag = [e for e in bag if case["start"] + ".000" <= e["at"] < case["end"] + ".000"]
    out = []
    while bag:
        k = 0
        for i in range(1, len(bag)):
            if bag[i]["at"] < bag[k]["at"]:
                k = i
        out.append(bag.pop(k))
    return out


for _ in range(int(input())):
    print(json.dumps(tell(json.loads(input())), sort_keys=True))
