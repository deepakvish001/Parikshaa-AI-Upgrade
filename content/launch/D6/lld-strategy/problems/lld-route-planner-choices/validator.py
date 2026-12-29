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
q = ints(1, 1, 2000)[0]
size = {"add": 4, "close": 1, "fastest": 0, "cheapest": 0, "fewest": 0, "within": 1, "best": 0}
asked = 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name], "a command and its words")
    if name in ("add", "close"):
        need(re.fullmatch(r"[a-z0-9_-]{1,12}", rest[0]) and rest[0] != "none", "a route name")
        rest = rest[1:]
    need(all(x.isdigit() for x in rest), "whole numbers")
    a = [int(x) for x in rest]
    if name == "add":
        need(1 <= a[0] <= 10000 and 1 <= a[1] <= 10000 and a[2] <= 20, "a number out of range")
    if name == "within":
        need(1 <= a[0] <= 10000, "limit")
    asked += name in ("add", "close", "best")
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
