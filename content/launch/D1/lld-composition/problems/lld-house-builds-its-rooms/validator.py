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
size = {"add": 4, "remove": 2, "area": 1, "widen": 3, "down": 1, "enter": 2, "look": 0}
printed = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(not a or a[0] in ("a", "b"), "the house")
    need(len(a) < 2 or re.fullmatch("[a-z0-9_-]{1,20}", a[1]), "the room's name")
    need(all(x.isdigit() and 1 <= int(x) <= 100 for x in a[2:]), "a number out of range")
    printed += name != "down"
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
