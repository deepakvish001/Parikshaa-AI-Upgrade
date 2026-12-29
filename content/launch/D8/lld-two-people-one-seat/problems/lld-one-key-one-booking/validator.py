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
size = {"desk": 1, "refuse": 1, "accept": 1, "left": 0, "book": 3, "again": 4, "each": 2}
names = {"refuse": 1, "accept": 1, "book": 2, "again": 2}
runs = said = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    k = names.get(name, 0)
    need(all(re.fullmatch(r"[a-z0-9_-]+", x) and not x.startswith("guest") for x in a[:k]), "a name")
    need(all(x.isdigit() and int(x) >= 1 for x in a[k:]), "a number")
    b = [int(x) for x in a[k:]]
    if name == "desk":
        need(b[0] <= 100000, "places")
    elif b:
        need(b[0] <= 100, "count")
    if name in ("again", "each"):
        runs += 1
        need(2 <= b[1] <= 6, "n")
    said += name in ("left", "book", "again", "each")
need(runs <= 10, "at most 10 again and each")
need(said > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
