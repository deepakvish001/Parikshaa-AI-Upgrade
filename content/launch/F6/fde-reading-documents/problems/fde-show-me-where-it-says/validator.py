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


import re
import json


def row():
    """A line as it is: inside the JSON, spaces side by side are wanted."""
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return DATA[AT - 1]


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(row())
    need(set(c) == {"labels", "lines"} and 1 <= len(c["labels"]) <= 8, "labels of 1 to 8 fields, and lines")
    every = [x for some in c["labels"].values() for x in some]
    need(all(1 <= len(some) <= 4 for some in c["labels"].values()) and len({x.lower() for x in every}) == len(every), "1 to 4 labels, none twice")
    need(all(len(x) <= 30 and re.fullmatch(r"[A-Za-z0-9.]+( [A-Za-z0-9.]+)*", x) for x in every), "a label of English letters, digits, dots and single spaces")
    need(len(c["lines"]) <= 60 and all(len(x) <= 100 and "\t" not in x for x in c["lines"]), "at most 60 lines of 100 characters")

need(AT == len(DATA), "extra lines at the end")
