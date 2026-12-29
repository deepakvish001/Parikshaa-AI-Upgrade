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
size = {"button": 2, "slider": 3, "stamp": 2, "save": 3, "create": 2, "resize": 2, "show": 1, "remove": 2, "names": 1}
where = {"button": [1], "slider": [2], "stamp": [1], "resize": [1]}
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(all(re.fullmatch("[a-z0-9_-]{1,12}", x) for x in a), "a word")
    for j in where.get(name, []):
        need(a[j].isdigit() and 1 <= int(a[j]) <= 1000, "width")
    if name == "slider":
        need(a[0].isdigit() and a[1].isdigit() and int(a[0]) < int(a[1]) <= 1000, "low and high")
    if name in ("save", "create", "remove", "names"):
        need(a[0] in ("1", "2"), "palette")
    if name in ("save", "resize", "show"):
        i = a[2] if name == "save" else a[0]
        need(i.isdigit() and 1 <= int(i) <= 2000, "a widget number")
    asked += name in ("create", "show", "remove", "names")
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
