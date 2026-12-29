import json
from datetime import date


def closing(log, sunsets, today):
    now = date.fromisoformat(today)
    pairs = {}
    for line in log:
        if line["version"] in sunsets:
            days = pairs.setdefault((line["caller"], line["version"]), {})
            day = date.fromisoformat(line["day"])
            days[day] = days.get(day, 0) + line["calls"]

    phone = []
    for (caller, version), days in pairs.items():
        when = sorted(date.fromisoformat(x["day"]) for x in log if (x["caller"], x["version"]) == (caller, version))
        gap = max(((b - a).days for a, b in zip(when, when[1:])), default=30)
        silence = (now - when[-1]).days
        if silence > max(7, 2 * gap):
            continue
        phone.append({
            "caller": caller,
            "version": version,
            "days_left": (date.fromisoformat(sunsets[version]) - now).days,
            "calls": sum(n for d, n in days.items() if (now - d).days < 30),
        })
    phone.sort(key=lambda p: (p["days_left"], -p["calls"], p["caller"], p["version"]))

    busy = {p["version"] for p in phone}
    close = sorted(v for v, s in sunsets.items() if date.fromisoformat(s) < now and v not in busy)
    return {"phone": phone, "close": close}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(closing(case["log"], case["sunsets"], case["today"]), sort_keys=True))


main()
