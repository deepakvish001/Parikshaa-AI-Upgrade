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


def row():
    """A line as it is: inside the JSON, spaces side by side are wanted."""
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return DATA[AT - 1]


t = ints(1, 1, 200)[0]
total = 0
for _ in range(t):
    c = json.loads(row())
    need(set(c) == {"size", "lines"} and 1 <= c["size"] <= 500 and 1 <= len(c["lines"]) <= 2000, "size from 1 to 500, 1 to 2000 lines")
    total += len(c["lines"])
    begun = False
    for x in c["lines"]:
        need(len(x) <= 80, "a line has at most 80 characters")
        begun = begun or x.startswith("* ")
        need(begun or not x.startswith("  "), "a further line without an entry above it")
        need(not x.strip().startswith("pieces ") or not x.startswith("  ") or x.strip()[7:].isdigit(), "pieces and a number")
need(total <= 10000, "at most 10000 lines in all")

need(AT == len(DATA), "extra lines at the end")
