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
q = ints(1, 1, 200)[0]
name = re.compile("[a-z0-9]{1,10}")
cams = line().split(" ")
need(1 <= len(cams) <= 10 and len(set(cams)) == len(cams) and all(name.fullmatch(c) for c in cams), "the cameras")
for _ in range(q):
    kind, *a = line().split(" ")
    need(kind in ("lend", "back", "shoot", "free") and len(a) == {"lend": 1, "back": 2, "shoot": 2, "free": 0}[kind], "a call")
    need(all(name.fullmatch(x) for x in a), "a name")
    need(kind != "shoot" or a[1] in ("good", "bad"), "good or bad")

need(AT == len(DATA), "extra lines at the end")
