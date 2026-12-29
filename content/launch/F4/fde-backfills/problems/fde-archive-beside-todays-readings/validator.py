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
    need(set(c) == {"rows", "archive", "beside"}, "rows, archive and beside")
    for name in ("rows", "archive"):
        keys = [(r["meter"], r["day"]) for r in c[name]]
        need(len(keys) <= 40 and len(set(keys)) == len(keys), "too many rows, or a meter and day twice")
    need(all(r["by"] in ("live", "estimate", "archive") for r in c["rows"]), "an unknown writer")
    seen = {}
    for w in c["beside"]:
        key = (w["meter"], w["day"])
        need(w["by"] in ("live", "estimate") and w["look"] == seen.get(key, 0) + 1 <= 4, "looks go 1, 2, 3, 4 for a row")
        seen[key] = w["look"]
    need(all(0 <= r["kwh"] <= 999999 for name in c for r in c[name]), "kwh out of range")

need(AT == len(DATA), "extra lines at the end")
