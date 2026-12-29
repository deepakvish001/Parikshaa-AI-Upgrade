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
    need(set(c) == {"few", "percent", "workers", "nights"}, "few, percent, workers and nights")
    need(0 <= c["few"] <= 50 and 0 <= c["percent"] <= 100, "few or percent out of range")
    need(len(c["workers"]) <= 400 and 1 <= len(c["nights"]) <= 12, "workers or nights out of range")
    for night in c["nights"]:
        need(set(night) == {"list", "approved"} and len(night["list"]) <= 400, "a night")
        need(all(isinstance(s, str) for s in night["list"].values()) and len(set(night["approved"])) == len(night["approved"]), "sites are texts")

need(AT == len(DATA), "extra lines at the end")
