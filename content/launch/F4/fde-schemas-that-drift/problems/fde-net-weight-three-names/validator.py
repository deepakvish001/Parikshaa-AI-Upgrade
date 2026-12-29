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
import re


def line():
    """The next line as it stands: two spaces together are part of the data here."""
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return DATA[AT - 1]


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"fields", "day", "rows"}, "fields, day and rows")
    need(1 <= len(c["fields"]) <= 6 and len(c["rows"]) <= 40, "too many fields or rows")
    need(re.fullmatch(r"\d{4}-\d{2}-\d{2}", c["day"]), "day")
    names = [x for f in c["fields"] for x in f["names"]]
    need(len(names) == len(set(names)), "a name in two fields")
    need(len({f["field"] for f in c["fields"]}) == len(c["fields"]) and all(f["field"] != "row" for f in c["fields"]), "a field twice")
    for f in c["fields"]:
        need(set(f) == {"field", "names", "old_until", "number"} and 1 <= len(f["names"]) <= 4, "a field")
        need(re.fullmatch(r"\d{4}-\d{2}-\d{2}", f["old_until"]) and isinstance(f["number"], bool), "old_until or number")
        for r in c["rows"]:
            for x in f["names"]:
                v = r.get(x)
                need(v is None or isinstance(v, str), "a cell is text or null")
                need(not f["number"] or not v or not v.strip() or re.fullmatch(r"[0-9]{1,12}(\.[0-9]{1,6})?", v.strip()), "not a number")

need(AT == len(DATA), "extra lines at the end")
