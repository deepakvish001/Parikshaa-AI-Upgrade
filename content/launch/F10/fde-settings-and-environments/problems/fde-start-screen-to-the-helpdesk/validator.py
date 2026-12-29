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


def record():
    """One line of JSON; a text in it may hold two spaces together."""
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    need(DATA[AT - 1] == DATA[AT - 1].strip(), "spaces at an end")
    return json.loads(DATA[AT - 1])


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = record()
    need(set(c) == {"settings", "lines"}, "settings and lines")
    need(len(c["settings"]) <= 10 and len(c["lines"]) <= 12, "too many settings or lines")
    need(all(type(v) is str and len(v) <= 40 for v in c["settings"].values()), "a value of at most 40 letters")
    need(all(type(x) is str and len(x) <= 200 for x in c["lines"]), "a line of at most 200 letters")

need(AT == len(DATA), "extra lines at the end")
