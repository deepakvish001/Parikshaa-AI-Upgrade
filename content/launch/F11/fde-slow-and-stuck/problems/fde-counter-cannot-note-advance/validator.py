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
    need(set(c) == {"tries", "rows", "make", "takes", "counter"} and 1 <= c["tries"] <= 5, "tries, rows, make, takes and counter")
    need(1 <= len(c["rows"]) <= 10 and 1 <= len(c["make"]) <= 10 and len(c["counter"]) <= 60, "too many or too few rows, orders or changes")
    fields = {"design", "words", "advance", "proof"}
    need(all(set(r) == fields for r in c["rows"].values()) and all(no in c["rows"] for no in c["make"]), "a row has four fields, and make names rows")
    need(len(c["takes"]) >= 1 and all(1 <= x <= 60 for x in c["takes"]), "takes out of range")
    need([x[0] for x in c["counter"]] == sorted(x[0] for x in c["counter"]), "changes are not in order")
    for at, no, change in c["counter"]:
        need(at >= 1 and no in c["rows"] and (change is None or (change and set(change) <= {"design", "words", "advance"})), "a bad change")

need(AT == len(DATA), "extra lines at the end")
