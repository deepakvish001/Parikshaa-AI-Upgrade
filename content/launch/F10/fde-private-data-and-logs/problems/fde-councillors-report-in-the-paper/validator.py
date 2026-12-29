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


import json, re
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"patient", "since", "until", "reports", "events"}, "the five parts")
    need(c["since"] <= c["until"] and len(c["reports"]) <= 60 and len(c["events"]) <= 100, "sizes and times")
    made = {r["id"]: r["made"] for r in c["reports"]}
    need(len(made) == len(c["reports"]), "report IDs differ")
    for x in [c["since"], c["until"]] + list(made.values()) + [e["at"] for e in c["events"]]:
        need(re.fullmatch(r"\d{4}-\d\d-\d\d \d\d:\d\d", x), "a day and a time")
    for e in c["events"]:
        ids = [e["report"]] if e["act"] in ("open", "print") else e["shown"] if e["act"] == "search" else []
        need(len(ids) <= 10 and all(made.get(i, "") <= e["at"] for i in ids), "nobody sees a report before it is made")
        if e["act"] == "export":
            need(len(e["first"]) == len(e["last"]) == 10 and e["first"] <= e["last"], "first and last day")

need(AT == len(DATA), "extra lines at the end")
