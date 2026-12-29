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
    need(set(c) == {"order", "record", "seen", "change", "edits"}, "order, record, seen, change and edits")
    need(1 <= c["record"]["version"] <= 1000, "version out of range")
    need(len(c["seen"]) <= 8 and 1 <= len(c["change"]) <= 8 and len(c["edits"]) <= 6, "too many fields or edits")
    need(all(v is not None for v in c["change"].values()) and all(v is not None for v in c["record"]["fields"].values()), "no null in change or in the record")
    for e in c["edits"]:
        need(1 <= e["after"] <= 5 and e["set"] and all(v is not None for v in e["set"].values()), "an edit has after 1 to 5 and a set")

need(AT == len(DATA), "extra lines at the end")
