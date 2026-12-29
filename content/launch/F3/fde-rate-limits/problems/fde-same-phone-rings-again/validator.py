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
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"most", "span", "events"}, "most, span and events")
    need(1 <= c["most"] <= 20 and 1 <= c["span"] <= 86400 and 1 <= len(c["events"]) <= 500, "most, span or events out of range")
    before = 0
    for e in c["events"]:
        need(set(e) in ({"at", "phone"}, {"at", "phone", "dropped"}), "an event has at, phone and perhaps dropped")
        need(before <= e["at"] <= 1000000 and isinstance(e["phone"], str) and 1 <= len(e["phone"]) <= 20, "at goes down, or a bad phone")
        need(0 <= e.get("dropped", 0) <= e["at"], "dropped is later than its report")
        before = e["at"]

need(AT == len(DATA), "extra lines at the end")
