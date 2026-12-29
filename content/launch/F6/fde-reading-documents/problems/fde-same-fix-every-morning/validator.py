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
total = 0
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"habits", "proof", "events"} and 1 <= c["proof"] <= 5 and len(c["events"]) <= 300, "habits, proof from 1 to 5, at most 300 events")
    total += len(c["events"])
    seen = {}
    for e in c["events"]:
        need(len(e) == 1 and ("show" in e or "fix" in e), "an event is a show or a fix")
        if "show" in e:
            p = e["show"]
            need(set(p) == {"id", "supplier", "fields"} and len(p["fields"]) <= 6, "id, supplier and at most 6 fields")
            need(all(v is None or 1 <= len(v) <= 30 for v in p["fields"].values()), "a text of 1 to 30 characters")
            need(p["id"] not in seen or seen[p["id"]]["supplier"] == p["supplier"], "a paper changes its supplier")
            seen[p["id"]] = p
        else:
            f = e["fix"]
            need(set(f) == {"id", "field", "value"} and f["id"] in seen and f["field"] in seen[f["id"]]["fields"] and 1 <= len(f["value"]) <= 30, "a fix of a field that was shown")
need(total <= 6000, "at most 6000 events in all")

need(AT == len(DATA), "extra lines at the end")
