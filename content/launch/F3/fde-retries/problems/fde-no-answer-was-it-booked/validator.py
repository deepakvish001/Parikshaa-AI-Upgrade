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
for _ in range(ints(1, 1, 200)[0]):
    c = json.loads(line())
    need(set(c) == {"ref", "lag", "tries", "old", "calls", "finds"}, "ref, lag, tries, old, calls and finds")
    need(1 <= c["lag"] <= 60 and 1 <= c["tries"] <= 10 and 0 <= c["old"] <= 3, "lag, tries or old out of range")
    need(1 <= len(c["calls"]) <= 10 and len(c["finds"]) <= 10 and all(0 <= x <= 5 for x in c["finds"]), "calls or finds")
    for k in c["calls"]:
        need(0 <= k["shows"] <= c["lag"], "a booking shows within lag")
        need(k["status"] in (0, 201) or 400 <= k["status"] <= 599, "status")
        need(k["done"] is True if k["status"] == 201 else k["status"] in (0, 500, 502, 504) or k["done"] is False, "done does not fit the status")

need(AT == len(DATA), "extra lines at the end")
