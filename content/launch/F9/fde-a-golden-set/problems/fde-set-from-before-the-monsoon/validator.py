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
t = ints(1, 1, 200)[0]
gs = es = 0
def date(d):
    need(len(d) == 10 and d[4] == "-" and d[7] == "-" and (d[:4] + d[5:7] + d[8:]).isdigit(), "a date as year-month-day")
    return d
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"today", "golden", "notes", "calls"}, "today, golden, notes and calls")
    date(c["today"])
    need(len(c["golden"]) <= 1000 and len(c["notes"]) <= 1000 and len(c["calls"]) <= 12, "sizes")
    gs += len(c["golden"])
    es += len(c["notes"])
    for q in c["golden"]:
        need(1 <= len(q["notes"]) <= 4 and q["kind"] and date(q["checked"]) <= c["today"], "1 to 4 notes, checked by today")
    days = [date(e["on"]) for e in c["notes"]]
    need(days == sorted(days), "entries sorted by day")
    need(all(e["what"] in ("changed", "withdrawn") for e in c["notes"]), "changed or withdrawn")
    need(all(1 <= x <= 100000 for x in c["calls"].values()), "calls of a kind")
need(gs <= 8000 and es <= 8000, "at most 8000 questions and entries")

need(AT == len(DATA), "extra lines at the end")
