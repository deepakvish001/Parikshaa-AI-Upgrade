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
size = {"seeded": 1, "fixed": 3, "enter": 2, "draw": 0, "winners": 0, "asked": 0}
asked = 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name], "a command and its words")
    asked += name not in ("seeded", "fixed")
    if name == "enter":
        need(re.fullmatch("[a-z0-9_-]{1,12}", rest[0]), "a name")
        need(rest[1].isdigit() and 1 <= int(rest[1]) <= 100, "coupons")
    else:
        need(all(x.isdigit() and int(x) <= (65535 if name == "seeded" else 100000) for x in rest), "a number out of range")
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
