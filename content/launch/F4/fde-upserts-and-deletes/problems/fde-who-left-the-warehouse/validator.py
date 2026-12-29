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
    need(set(c) == {"table", "listing"} and set(c["listing"]) == {"site", "made_at", "codes"}, "table and listing")
    need(len(c["table"]) <= 400 and len(c["listing"]["codes"]) <= 400, "at most 400")
    need(0 <= c["listing"]["made_at"] <= 10**6, "made_at out of range")
    listed = set(c["listing"]["codes"])
    for r in c["table"]:
        need(set(r) == {"site", "code", "by_hand", "saved_at", "gone"}, "fields of a row")
        need(type(r["by_hand"]) is bool and type(r["gone"]) is bool and 0 <= r["saved_at"] <= 10**6, "values of a row")
        need(not (r["by_hand"] and r["code"] in listed), "a code typed by hand is in the client's list")
    need(len({(r["site"], r["code"]) for r in c["table"]}) == len(c["table"]), "a code twice at one site")

need(AT == len(DATA), "extra lines at the end")
