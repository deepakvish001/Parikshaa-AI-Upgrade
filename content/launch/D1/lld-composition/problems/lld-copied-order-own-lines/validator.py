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
size = {"add": 4, "set": 3, "total": 1, "show": 1, "scribble": 1, "copy": 2}
words = {"add": 2, "set": 2, "copy": 2}
printed = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    k = words.get(name, 1)
    need(all(re.fullmatch("[a-z0-9_-]{1,20}", x) for x in a[:k]), "a name")
    need(all(x.isdigit() for x in a[k:]), "a number")
    if name == "add":
        need(1 <= int(a[2]) <= 10000 and 1 <= int(a[3]) <= 100, "price or quantity")
    if name == "set":
        need(0 <= int(a[2]) <= 100, "quantity")
    printed += name in ("set", "total", "show")
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
