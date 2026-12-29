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
mine = ("plain", "bounded", "norepeat")
odd = ("silent", "liar", "keeper", "stack", "sticky")
asked = 0
for _ in range(q):
    what, *a = line().split(" ")
    need(all(re.fullmatch(r"[a-z0-9_-]{1,20}", x) for x in a), "plain words")
    if what in ("new", "check"):
        need(len(a) >= 2 and a[0] in (mine if what == "new" else mine + odd), "a kind")
        need(a[1].isdigit() and 1 <= int(a[1]) <= 100, "limit")
        need(len(a) == 2 if what == "new" else 3 <= len(a) <= 52, "the jobs")
    else:
        need((what == "offer" and len(a) == 1) or (what in ("take", "size") and not a), "a command")
    asked += what != "new"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
