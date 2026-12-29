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
size = {"tank": 2, "fill": 2, "drain": 2, "pour": 3, "level": 1, "space": 1}
known, asked = set(), 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(re.fullmatch("[a-z0-9_-]+", a[0]), "a name")
    if name == "tank":
        known.add(a[0])
    need(a[0] in known, "a tank that was not made")
    if name == "pour":
        need(a[1] in known and a[0] != a[1], "two different tanks")
    if size[name] > 1:
        need(a[-1].isdigit() and (1 if name == "tank" else 0) <= int(a[-1]) <= 100000, "a number out of range")
    asked += name != "tank"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
