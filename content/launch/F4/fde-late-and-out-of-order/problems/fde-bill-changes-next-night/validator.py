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
    need(set(c) == {"nights"} and 1 <= len(c["nights"]) <= 40, "1 to 40 nights")
    need(sum(len(x["events"]) for x in c["nights"]) <= 2000, "2000 events at most")
    last, known = 0, {}
    for x in c["nights"]:
        need(set(x) == {"locked", "events"} and last <= x["locked"] <= 1000, "locked never goes down")
        last = x["locked"]
        for e in x["events"]:
            need(set(e) == {"truck", "day", "minute", "door"}, "the four fields")
            need(0 <= e["day"] <= 1000 and 0 <= e["minute"] <= 1439 and e["door"] in ("open", "shut"), "a value out of range")
            need(known.setdefault((e["truck"], e["day"], e["minute"]), e["door"]) == e["door"], "one event a minute for a truck")

need(AT == len(DATA), "extra lines at the end")
