import json

for _ in range(int(input())):
    p = json.loads(input())
    calls, covered = 0, 0
    while covered < p["voters"]:
        calls += 1
        covered += p["per_call"]
    left, day, minute, today = calls, 1, p["start"], 0
    while True:
        if p["opens"] <= minute < p["closes"]:
            now = min(left, p["per_minute"], p["per_day"] - today)
            left -= now
            today += now
            if left == 0:
                break
        minute += 1
        if minute == 1440:
            day, minute, today = day + 1, 0, 0
    print(json.dumps({"calls": calls, "day": day, "clock": f"{minute // 60:02d}:{minute % 60:02d}"}, sort_keys=True))
