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


def line():
    """The next line as it stands: two spaces together are part of the data here."""
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return DATA[AT - 1]


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"old", "new", "rows"}, "old, new and rows")
    need(len(c["rows"]) <= 60, "at most 60 rows")
    for m in (c["old"], c["new"]):
        need(len(m) <= 15, "at most 15 fields")
        for r in m.values():
            need(set(r) == {"from", "steps"} and len(r["steps"]) <= 5, "from and at most 5 steps")
            for i, s in enumerate(r["steps"]):
                need(s in ("trim", "upper", "whole") or (isinstance(s, dict) and set(s) == {"swap"}), "unknown step")
                need(s != "whole" or i == len(r["steps"]) - 1, "whole is the last step")
    for r in c["rows"]:
        need(all(v is None or isinstance(v, str) for v in r.values()), "a cell is text or null")

need(AT == len(DATA), "extra lines at the end")
