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
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"engines", "k"} and 1 <= c["k"] <= 50, "engines and k")
    need(1 <= len(c["engines"]) <= 4 and len({e["name"] for e in c["engines"]}) == len(c["engines"]), "1 to 4 engines with different names")
    for e in c["engines"]:
        need(set(e) == {"name", "better", "rows"} and e["better"] in ("high", "low"), "an engine")
        if e["rows"] is not None:
            need(len(e["rows"]) <= 300 and len({r[0] for r in e["rows"]}) == len(e["rows"]), "rows")
            need(all(re.fullmatch(r"[^#]+#\d+", p) and 0 <= x <= 100000 for p, x in e["rows"]), "a part or a number")

need(AT == len(DATA), "extra lines at the end")
