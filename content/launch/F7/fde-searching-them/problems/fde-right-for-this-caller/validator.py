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
t = ints(1, 1, 200)[0]
day = re.compile(r"\d{4}-\d\d-\d\d")
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"rows", "caller", "k"}, "rows, caller and k")
    need(len(c["rows"]) <= 200 and 1 <= c["k"] <= 20, "too many rows, or k out of range")
    need(set(c["caller"]) == {"scheme", "district", "day", "lang"} and day.fullmatch(c["caller"]["day"]) is not None, "caller")
    need(len({r["id"] for r in c["rows"]}) == len(c["rows"]), "ids must differ")
    need(len({(r["order"], r["lang"]) for r in c["rows"]}) == len(c["rows"]), "one row for an order in a language")
    for r in c["rows"]:
        need(set(r) == {"id", "order", "scheme", "lang", "districts", "start", "end", "score"}, "fields of a row")
        need(0 <= r["score"] <= 1000 and day.fullmatch(r["start"]) is not None, "score or start")
        need(r["end"] is None or day.fullmatch(r["end"]) is not None and r["start"] <= r["end"], "end")

need(AT == len(DATA), "extra lines at the end")
