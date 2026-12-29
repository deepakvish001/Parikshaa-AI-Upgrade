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
    w = json.loads(line())
    need(set(w) == {"rate", "extra", "fund", "advance", "shifts"}, "rate, extra, fund, advance and shifts")
    need(1000 <= w["rate"] <= 50000 and 0 <= w["extra"] <= 100 and 0 <= w["fund"] <= 20 and 0 <= w["advance"] <= 50000, "a number out of range")
    need(len(w["shifts"]) <= 31, "at most 31 shifts")
    for s in w["shifts"]:
        need(set(s) == {"minutes", "night"} and 1 <= s["minutes"] <= 720 and 0 <= s["night"] <= s["minutes"], "minutes or night out of range")

need(AT == len(DATA), "extra lines at the end")
