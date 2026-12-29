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
size = {"photo": 3, "square": 2, "wide": 3, "high": 3, "show": 1, "fit": 3}
names, asked = set(), 0
for _ in range(q):
    what, *a = line().split(" ")
    need(what in size and len(a) == size[what], "a command and its words")
    need(re.fullmatch(r"[a-z0-9_-]{1,20}", a[0]), "a name")
    known = a[1] if what in ("wide", "high") else a[0]
    need(what in ("photo", "square") or known in names, "a known frame")
    names.add(a[0])
    for x in (a[2:] if what in ("wide", "high") else a[1:]):
        need(x.isdigit() and 1 <= int(x) <= 1000, "a size")
    asked += what in ("show", "fit")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
