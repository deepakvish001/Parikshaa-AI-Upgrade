import json
from datetime import date


def stamp(text):
    return date.fromisoformat(text[:10]).toordinal() * 1440 + int(text[11:13]) * 60 + int(text[14:16])


def minutes(o, first, last):
    h, m = o["offset"][1:].split(":")
    ahead = int(h) * 60 + int(m)
    if o["offset"][0] == "-":
        ahead = -ahead
    taken = set()
    lo, hi = stamp(first + " 00:00"), stamp(last + " 23:59")
    for b in o["busy"]:
        if b["state"] != "cancelled":
            taken.update(range(max(lo, stamp(b["from"])), min(hi, stamp(b["to"]) - 1) + 1))
    free = set()
    for d in range(date.fromisoformat(first).toordinal(), date.fromisoformat(last).toordinal() + 1):
        day = date.fromordinal(d)
        if "Mon Tue Wed Thu Fri Sat Sun".split()[day.weekday()] in o["off"] or day.isoformat() in o["holidays"]:
            continue
        for x in range(stamp(day.isoformat() + " " + o["opens"]), stamp(day.isoformat() + " " + o["closes"])):
            if x not in taken:
                free.add(x - ahead)
    return free


def text(x):
    return "%s %02d:%02d" % (date.fromordinal(x // 1440).isoformat(), x % 1440 // 60, x % 60)


for _ in range(int(input())):
    c = json.loads(input())
    both = minutes(c["offices"][0], c["first"], c["last"]) & minutes(c["offices"][1], c["first"], c["last"])
    out = []
    for x in sorted(both):
        if x - 1 not in both:
            start = x
        if x + 1 not in both and x + 1 - start >= c["need"]:
            out.append([text(start), text(x + 1)])
    print(json.dumps(out, sort_keys=True))
