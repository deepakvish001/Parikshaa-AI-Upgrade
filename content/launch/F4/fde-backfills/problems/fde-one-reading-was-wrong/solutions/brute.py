import json
from datetime import date, timedelta


def pair(table, day):
    before = after = None
    for d in sorted(table):
        if d < day:
            before = (d, table[d])
        elif after is None:
            after = (d, table[d])
    return None if before is None or after is None else (before, after)


def spans(marks, days):
    out, open_ = [], False
    for d in days:
        if d in marks and open_:
            out[-1][1] = d
        elif d in marks:
            out.append([d, d])
        open_ = d in marks
    return out


def slow(c):
    named = [d for r in c["readings"].values() for d in r] + [x["day"] for x in c["corrections"]]
    if not named:
        return {"use": {}, "report": []}
    start, end = date.fromisoformat(min(named)), date.fromisoformat(c["last"])
    days = [str(start + timedelta(days=i)) for i in range((end - start).days + 1)]
    use, hit = {}, set()
    for meter in {x["meter"] for x in c["corrections"]}:
        old = c["readings"].get(meter, {})
        new = dict(old)
        for x in c["corrections"]:
            if x["meter"] == meter:
                new[x["day"]] = x["kwh"]
        new = {d: v for d, v in new.items() if v is not None}
        marks = {d for d in days if pair(old, d) != pair(new, d)}
        if marks:
            use[meter] = spans(marks, days)
            hit |= marks
    report = {d for i, d in enumerate(days) if any(x in hit for x in days[max(0, i - c["window"] + 1): i + 1])}
    return {"use": use, "report": spans(report, days)}


for _ in range(int(input())):
    print(json.dumps(slow(json.loads(input())), sort_keys=True))
