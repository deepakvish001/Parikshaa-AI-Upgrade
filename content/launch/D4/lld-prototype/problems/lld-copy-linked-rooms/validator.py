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
q = ints(1, 1, 3000)[0]
size = {"room": 1, "lift": 2, "link": 2, "rename": 2, "copier": 1, "copy": 2, "open": 2, "same": 2, "walk": 1}
seen = {name: 0 for name in size}


def number(x, hi):
    need(x.isdigit() and 1 <= int(x) <= hi, "a number out of range")


for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(all(re.fullmatch("[a-z0-9_-]{1,12}", x) for x in a), "a word")
    seen[name] += 1
    if name == "lift":
        number(a[1], 20)
    if name in ("copier", "copy"):
        number(a[0], 2)
    if name in ("link", "rename", "open", "same", "walk"):
        number(a[0], 3000)
    if name in ("link", "copy", "open", "same"):
        number(a[1], 3000)
need(seen["copy"] <= 10 and seen["walk"] <= 30, "too many copies or walks")
need(seen["same"] + seen["walk"] > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
