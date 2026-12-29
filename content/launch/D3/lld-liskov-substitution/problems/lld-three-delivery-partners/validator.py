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
q = ints(1, 1, 1000)[0]
size = {"partner": 2, "test": 1, "quote": 3, "due": 1, "send": 3, "cancel": 1, "total": 0}
names, asked = set(), 0
for _ in range(q):
    what, *a = line().split(" ")
    need(what in size and len(a) == size[what], "a command and its words")
    need(not a or re.fullmatch(r"[a-z0-9_-]{1,20}", a[0]), "a name")
    if what == "partner":
        need(a[0] not in names and a[0] != "-" and a[1] in ("cycle", "van", "drone", "walk"), "a new partner")
        names.add(a[0])
        need(len(names) <= 8, "too many partners")
    elif what in ("test", "quote", "due"):
        need(a[0] in names, "a known partner")
    if what in ("quote", "send"):
        need(a[1].isdigit() and 1 <= int(a[1]) <= 20000, "grams")
        need(a[2].isdigit() and 1 <= int(a[2]) <= 60, "km")
    asked += what != "partner"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
