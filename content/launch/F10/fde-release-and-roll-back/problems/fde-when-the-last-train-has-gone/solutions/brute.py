import datetime as dt
import json

DAYS = "mon tue wed thu fri sat sun".split()
ZERO = dt.datetime(2020, 1, 1)


def clock(text):
    h, m = text.split(":")
    return int(h) * 60 + int(m)


for _ in range(int(input())):
    c = json.loads(input())
    metro = c["metro"]
    now = int((dt.datetime.strptime(c["now"], "%Y-%m-%dT%H:%M") - ZERO).total_seconds()) // 60
    today = (now + metro["ahead"]) // 1440
    spans = []
    for day in range(today - 2, today + 90):
        date = ZERO + dt.timedelta(days=day)
        pair = metro["nights"].get(DAYS[date.weekday()])
        if pair and date.strftime("%Y-%m-%d") not in metro["no_work"]:
            a, b = clock(pair[0]), clock(pair[1])
            base = day * 1440 - metro["ahead"]
            spans.append((base + a, base + b + (1440 if b < a else 0)))
    best = None
    for start in sorted({now} | {a for a, b in spans if a > now}):
        if any(a <= start and start + c["minutes"] <= b for a, b in spans):
            best = (ZERO + dt.timedelta(minutes=start)).strftime("%Y-%m-%dT%H:%M")
            break
    print(json.dumps(best))
