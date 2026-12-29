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
size = {"new": 3, "load": 2, "take": 2, "jam": 1, "fix": 1, "notes": 1, "total": 0, "left": 1, "day": 0}
loaded = set()
shown = 0
for i in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(i > 0 or name == "new", "the first command is new")
    if name in ("take", "left"):
        need(re.fullmatch(r"[a-z0-9_-]+", a[0]), "a card")
        a = a[1:]
    need(all(x.isdigit() for x in a), "numbers")
    a = [int(x) for x in a]
    if name == "new":
        need(1 <= a[0] <= 100 and 1 <= a[1] <= 5000 and 1 <= a[2] <= 50000, "room and limits")
        loaded = set()
    elif name == "take":
        need(1 <= a[0] <= 9999, "amount")
    elif name in ("load", "jam", "fix", "notes"):
        need(10 <= a[0] <= 500 and a[0] % 10 == 0, "value")
    if name == "load":
        need(a[1] <= 200, "count")
        loaded.add(a[0])
        need(len(loaded) <= 5, "too many values")
    shown += name not in ("new", "jam", "fix", "day")
need(shown > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
