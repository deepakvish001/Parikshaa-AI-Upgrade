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


def check(v, depth, in_list):
    need(depth <= 9, "too deep")
    if isinstance(v, list):
        need(not in_list and len(v) <= 12, "a list in a list, or more than 12 items")
        for x in v:
            need(x is not None, "a null item")
            check(x, depth + 1, True)
    elif isinstance(v, dict):
        for k, x in v.items():
            need(k != "" and "." not in k and k not in ("_id", "_parent", "value"), "a field name")
            check(x, depth + 1, False)
    else:
        need(v is None or isinstance(v, (str, int, bool)), "a plain value")


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"name", "records"} and c["name"] and "." not in c["name"], "name and records")
    need(len(c["records"]) <= 40, "at most 40 records")
    for r in c["records"]:
        need(isinstance(r, dict) and isinstance(r.get("id"), str) and r["id"] != "", "a record has a text id")
        check(r, 0, False)
    need(len({r["id"] for r in c["records"]}) == len(c["records"]), "an id twice")

need(AT == len(DATA), "extra lines at the end")
