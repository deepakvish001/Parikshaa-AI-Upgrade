import json


def clock(now):
    seconds = now + 5 * 3600 + 30 * 60
    return seconds // 86400, seconds % 86400 // 60


for _ in range(int(input())):
    case = json.loads(input())
    sent, out = [], []
    for now, n in case["asks"]:
        day, minute = clock(now)
        in_day = sum(k for d, m, k in sent if d == day)
        in_minute = sum(k for d, m, k in sent if (d, m) == (day, minute))
        if in_day + n <= case["per_day"] and in_minute + n <= case["per_minute"]:
            sent.append((day, minute, n))
            out.append({"go": True})
            continue
        full = "minute" if in_day + n <= case["per_day"] else "day"
        later = now + 1
        while (clock(later) == (day, minute)) if full == "minute" else (clock(later)[0] == day):
            later += 1 if full == "minute" or later % 60 else 60
        out.append({"go": False, "full": full, "wait": later - now})
    print(json.dumps(out, sort_keys=True))
