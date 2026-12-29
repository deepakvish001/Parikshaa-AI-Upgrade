import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


import json
from datetime import date
t = ints(1, 1, 200)[0]

def d(text):
    x = date.fromisoformat(text)
    need(len(text) == 10 and date(2015, 1, 1) <= x <= date(2030, 12, 31), "a date from 2015 to 2030")
    return x

for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"today", "keep", "records", "holds"}, "today, keep, records, holds")
    now = d(c["today"])
    need(all(0 <= v <= 4000 for v in c["keep"].values()), "keep out of range")
    need(len(c["records"]) <= 60 and len(c["holds"]) <= 10, "too many records or holds")
    ids = {r["id"]: r for r in c["records"]}
    need(len(ids) == len(c["records"]), "different IDs")
    for r in c["records"]:
        need(d(r["made"]) <= now and (r["amended"] is None or d(r["amended"]) <= now), "nothing after today")
        need("of" not in r or "of" not in ids.get(r["of"], {}), "a report has no of itself")
    for h in c["holds"]:
        need(d(h["from"]) <= d(h["to"]) and (h["lifted"] is None or d(h["placed"]) <= d(h["lifted"])), "a hold's dates")
        d(h["placed"])

need(AT == len(DATA), "extra lines at the end")
