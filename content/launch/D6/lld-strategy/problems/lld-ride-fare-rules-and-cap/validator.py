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
q = ints(1, 3, 2000)[0]


def word(x):
    need(re.fullmatch(r"[a-z0-9_-]{1,12}", x) and x != "usual", "a name")


def number(x, lo, hi):
    need(x.isdigit() and lo <= int(x) <= hi, "a number out of range")
    return int(x)


depth, desk, asked = {}, False, 0
for _ in range(q):
    name, *a = line().split(" ")
    if name == "fare":
        need(len(a) == 4, "a fare has four words")
        word(a[0])
        if a[1] in ("km", "minute"):
            number(a[2], 0, 1000)
            number(a[3], 0, 1000)
            depth[a[0]] = 0
        else:
            need(a[1] in ("surge", "cap", "round") and a[2] in depth, "a fare around a known fare")
            lo, hi = {"surge": (1, 300), "cap": (1, 100000), "round": (2, 1000)}[a[1]]
            number(a[3], lo, hi)
            depth[a[0]] = depth[a[2]] + 1
            need(depth[a[0]] <= 5, "too many fares around one another")
        continue
    if name == "desk":
        need(len(a) == 1 and a[0] in depth, "a desk needs a known fare")
        desk = True
        continue
    need(desk, "no desk is open")
    if name == "rule":
        need(len(a) in (4, 5) and a[1] in depth and a[2] in ("hours", "longer", "area"), "a rule")
        word(a[0])
        need(len(a) == (5 if a[2] == "hours" else 4), "the words of a condition")
        if a[2] == "hours":
            need(number(a[3], 0, 23) != number(a[4], 0, 23), "start and end are equal")
        elif a[2] == "longer":
            number(a[3], 0, 1000)
        else:
            word(a[3])
        continue
    asked += 1
    if name == "drop":
        need(len(a) == 1, "drop has one name")
        word(a[0])
    elif name == "cap":
        need(len(a) == 2, "cap has a name and a number")
        word(a[0])
        number(a[1], 1, 100000)
    else:
        need(name == "ride" and len(a) == 4, "a ride has four words")
        number(a[0], 0, 1000)
        number(a[1], 0, 1000)
        number(a[2], 0, 23)
        word(a[3])
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
