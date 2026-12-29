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
    need(set(c) == {"table", "sheet"}, "table and sheet")
    need(len(c["table"]) <= 60 and len(c["sheet"]) <= 60, "at most 60 rows")
    for r in c["table"]:
        need(set(r) == {"id", "branch", "code", "name", "phone"}, "fields of a table row")
        need(1 <= r["id"] <= 10**6, "id out of range")
    for r in c["sheet"]:
        need(set(r) == {"branch", "code", "name", "phone"} and all(isinstance(v, str) for v in r.values()), "fields of a sheet row")
    need(len({r["id"] for r in c["table"]}) == len(c["table"]), "ids repeat")
    need(len({(r["branch"], r["code"]) for r in c["table"]}) == len(c["table"]), "a worker is in the table twice")

need(AT == len(DATA), "extra lines at the end")
