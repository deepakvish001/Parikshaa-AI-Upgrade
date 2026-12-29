import json
from datetime import date

START = date(2026, 1, 1).toordinal()


def box(text):
    y, m, d = text.split("-")
    return date(int(y), int(m), int(d)).toordinal() - START


def case_out(case):
    now = box(case["today"])
    rows, busy = [], set()
    for version in case["sunsets"]:
        for caller in {l["caller"] for l in case["log"]}:
            calendar = [0] * (now + 1)
            for l in case["log"]:
                if l["caller"] == caller and l["version"] == version:
                    calendar[box(l["day"])] += l["calls"]
            started, run, longest, call_days = False, 0, 0, 0
            for c in calendar:
                run += 1
                if c:
                    if started:
                        longest = max(longest, run)
                    started, run = True, 0
                    call_days += 1
            if not started:
                continue
            if call_days == 1:
                longest = 30
            if run > 7 and run > longest * 2:
                continue
            busy.add(version)
            left = box(case["sunsets"][version]) - now
            rows.append((left, -sum(calendar[-30:]), caller, version))
    phone = [{"caller": c, "version": v, "days_left": left, "calls": -n} for left, n, c, v in sorted(rows)]
    close = sorted(v for v, s in case["sunsets"].items() if box(s) < now and v not in busy)
    return {"phone": phone, "close": close}


for _ in range(int(input())):
    print(json.dumps(case_out(json.loads(input())), sort_keys=True))
