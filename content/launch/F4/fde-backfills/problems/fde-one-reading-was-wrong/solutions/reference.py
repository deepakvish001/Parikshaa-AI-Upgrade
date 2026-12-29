import json
from datetime import date, timedelta


def join(ranges):
    out = []
    for a, b in sorted(ranges):
        if out and a <= out[-1][1] + timedelta(days=1):
            out[-1][1] = max(out[-1][1], b)
        else:
            out.append([a, b])
    return out


def run_again(readings, corrections, window, last):
    one = timedelta(days=1)
    fixes = {}
    for c in corrections:
        fixes.setdefault(c["meter"], {})[c["day"]] = c["kwh"]
    use, reach = {}, []
    for meter, fix in fixes.items():
        old = readings.get(meter, {})
        new = {d: v for d, v in {**old, **fix}.items() if v is not None}
        ranges = []
        for table in (old, new):
            days = sorted(table)
            for i, day in enumerate(days):
                if old.get(day) == new.get(day):
                    continue
                here = date.fromisoformat(day)
                if i > 0:
                    ranges.append([date.fromisoformat(days[i - 1]) + one, here])
                if i + 1 < len(days):
                    ranges.append([here + one, date.fromisoformat(days[i + 1])])
        if ranges:
            use[meter] = join(ranges)
            reach += use[meter]
    end = date.fromisoformat(last)
    report = join([a, min(end, b + (window - 1) * one)] for a, b in reach)
    show = lambda ranges: [[str(a), str(b)] for a, b in ranges]
    return {"use": {meter: show(r) for meter, r in use.items()}, "report": show(report)}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(run_again(case["readings"], case["corrections"], case["window"], case["last"]), sort_keys=True))


main()
