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
    need(set(c) == {"now", "events"} and 0 <= c["now"] <= 100000 and len(c["events"]) <= 40, "now and events")
    for e in c["events"]:
        if e["kind"] == "answer":
            need(e["from"] in ("model", "saved", "rules"), "from")
            need(("saved_at" in e) == (e["from"] == "saved") and 0 <= e.get("saved_at", 0) <= c["now"], "saved_at")
        else:
            need(e["kind"] == "action" and e["name"] and e["result"] in ("ok", "failed", "no_reply"), "an action")
            need("ref" not in e or e["result"] == "ok" and isinstance(e["ref"], str), "ref")

need(AT == len(DATA), "extra lines at the end")
