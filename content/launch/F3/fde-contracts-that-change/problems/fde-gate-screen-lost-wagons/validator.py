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
    r = json.loads(line())
    need(isinstance(r, dict), "a record is an object")
    for k in ("wagon", "wagon_no"):
        need(r.get(k) is None or (isinstance(r[k], str) and r[k] != ""), "a wagon number is text or null")
    for k in ("delay_min", "late_min"):
        need(r.get(k) is None or (type(r[k]) is int and 0 <= r[k] <= 5000), "minutes from 0 to 5000 or null")
    for k in ("loaded", "is_loaded"):
        need(r.get(k) is None or type(r[k]) is bool, "true, false or null")

need(AT == len(DATA), "extra lines at the end")
