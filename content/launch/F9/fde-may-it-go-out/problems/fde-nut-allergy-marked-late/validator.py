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
FORM = {"came": {"do", "id", "to"}, "sorted": {"do", "id", "by", "kind"}, "closed": {"do", "id"}, "danger": {"do", "id"}}
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"events", "limit"} and 1 <= c["limit"] <= 10 and len(c["events"]) <= 2000, "events and limit")
    known = set()
    for e in c["events"]:
        need(e.get("do") in FORM and set(e) == FORM[e["do"]], "an event has the wrong fields")
        need((e["id"] in known) != (e["do"] == "came"), "an ID comes once, before its other events")
        known.add(e["id"])
        need(e.get("to", "new") in ("new", "old") and e.get("by", "new") in ("new", "old"), "to and by are new or old")
        need(isinstance(e.get("kind", "x"), str) and e.get("kind", "x") != "", "kind is a text")

need(AT == len(DATA), "extra lines at the end")
