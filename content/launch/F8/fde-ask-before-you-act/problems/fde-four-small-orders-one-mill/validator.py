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
    need(set(c) == {"usual", "limits", "orders"}, "usual, limits and orders")
    need(all(0 <= v <= 10**9 for v in [c["usual"], *c["limits"].values()]), "a limit out of range")
    need(len(c["orders"]) <= 60, "at most 60 orders")
    for o in c["orders"]:
        need(set(o) - {"freight"} == {"day", "mill", "lines", "gst"}, "day, mill, lines and gst")
        need(0 <= o["gst"] <= 28 and 0 <= o.get("freight", 0) <= 5000000, "gst or freight out of range")
        need(1 <= len(o["lines"]) <= 6 and all(1 <= r["bags"] <= 1000 and 1 <= r["rate"] <= 1000000 for r in o["lines"]), "a line out of range")

need(AT == len(DATA), "extra lines at the end")
