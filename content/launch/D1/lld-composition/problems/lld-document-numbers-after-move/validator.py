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
q = ints(1, 1, 300)[0]
size = {"open": 1, "section": 2, "para": 2, "move": 3, "remove": 1, "number": 1, "outline": 0}
printed = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(not a or re.fullmatch("[a-z][a-z0-9_-]{0,19}", a[0]), "a name")
    need(len(a) < 2 or a[1] == "-" or re.fullmatch("[a-z][a-z0-9_-]{0,19}", a[1]), "the section under which")
    need(len(a) < 3 or (a[2].isdigit() and 1 <= int(a[2]) <= 300), "place")
    printed += name != "open"
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
