import json
from datetime import date, timedelta

MONTHS = "january february march april may june july august september october november december".split()
DAYS = "monday tuesday wednesday thursday friday saturday sunday".split()
NAMED, NUMBERS = {}, {}
for m in range(12):
    for d in range(1, 32):
        for num in {str(d), "%02d" % d}:
            for name in {MONTHS[m], MONTHS[m][:3]}:
                for tail in ("", "st", "nd", "rd", "th"):
                    NAMED["%s%s %s" % (num, tail, name)] = (m + 1, d)
                    NAMED["%s %s%s" % (name, num, tail)] = (m + 1, d)
            for mon in {str(m + 1), "%02d" % (m + 1)}:
                NUMBERS[num + "/" + mon] = NUMBERS[num + "-" + mon] = (m + 1, d)


def walk(start, days, fits):
    for i in range(days):
        day = start + timedelta(days=i)
        if fits(day):
            return day.isoformat()
    return None


def when_is(text, sent):
    if text is None:
        return None
    text = " ".join(text.lower().replace(",", " ").split())
    if text in ("today", "tomorrow"):
        return (sent + timedelta(days=len(text) // 8)).isoformat()
    for name in DAYS:
        if text in (name, name[:3]):
            return walk(sent + timedelta(days=1), 7, lambda x: DAYS[x.weekday()] == name)
    found = NAMED.get(text) or NUMBERS.get(text)
    if found:
        return walk(sent, 3000, lambda x: (x.month, x.day) == found)
    year = text[-4:]
    if len(text) > 5 and year.isdigit():
        found = NAMED.get(text[:-5]) if text[-5] == " " else NUMBERS.get(text[:-5]) if text[-5] in "/-" else None
        return walk(date(int(year), 1, 1), 365 + (int(year) % 4 == 0), lambda x: (x.month, x.day) == found)
    if len(text) == 10 and text[:4].isdigit():
        return walk(date(int(text[:4]), 1, 1), 365 + (int(text[:4]) % 4 == 0), lambda x: x.isoformat() == text)
    return None


def paise_of(text):
    if text is None:
        return None
    text = text.lower().strip()
    for front in ("₹", "rs.", "rs", "inr"):
        if text.startswith(front):
            text = text[len(front):].strip()
            break
    if text.endswith("/-"):
        text = text[:-2].strip()
    zeros = 2
    for unit, more in (("thousand", 3), ("k", 3), ("lakh", 5), ("lac", 5), ("crore", 7)):
        if text.endswith(unit):
            text, zeros = text[:-len(unit)].strip(), zeros + more
            break
    whole, point, part = text.partition(".")
    groups = whole.split(",")
    if not all(g.isdigit() for g in groups) or (point and not (part.isdigit() and len(part) <= 2)):
        return None
    return int("".join(groups) + part + "0" * (zeros - len(part)))


for _ in range(int(input())):
    c = json.loads(input())
    print(json.dumps({"date": when_is(c["when"], date.fromisoformat(c["sent_on"])), "paise": paise_of(c["budget"])}, sort_keys=True))
