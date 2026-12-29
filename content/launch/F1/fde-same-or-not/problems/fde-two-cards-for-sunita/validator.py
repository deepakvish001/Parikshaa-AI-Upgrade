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


def is_day(d):
    return d is None or isinstance(d, str) and re.fullmatch(r"\d{4}-\d\d-\d\d", d) is not None


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"copies"} and 1 <= len(c["copies"]) <= 12, "1 to 12 copies")
    need(len({x["id"] for x in c["copies"]}) == len(c["copies"]), "the ids are different")
    for x in c["copies"]:
        need(set(x) == {"id", "updated", "name", "phone", "email", "since", "may_message"}, "the seven fields")
        need(is_day(x["updated"]) and is_day(x["since"]), "a date or null")
        need(all(x[f] is None or isinstance(x[f], str) and len(x[f]) <= 60 for f in ("name", "phone", "email")), "text or null")
        need(x["may_message"] in (True, False, None), "true, false or null")

need(AT == len(DATA), "extra lines at the end")
