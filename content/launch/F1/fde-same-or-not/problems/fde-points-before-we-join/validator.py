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
    need(set(c) == {"patients", "shop", "rules"} and set(c["rules"]) == {"points", "common", "same_at", "ask_at"}, "patients, shop and rules")
    r = c["rules"]
    need(1 <= len(c["patients"]) <= 20 and 1 <= len(c["shop"]) <= 100, "too many rows, or none")
    need(1 <= len(r["points"]) <= 6 and all(0 <= a <= 100 and -100 <= d <= 0 for a, d in r["points"].values()), "points out of range")
    need(1 <= r["common"] <= 100 and 1 <= r["ask_at"] <= r["same_at"] <= 300, "a limit out of range")
    for rows in (c["patients"], c["shop"]):
        need(len({x["id"] for x in rows}) == len(rows), "the ids are different")
        need(all(set(x) == {"id"} | set(r["points"]) for x in rows), "an id and the fields of points")

need(AT == len(DATA), "extra lines at the end")
