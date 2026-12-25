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

q = ints(1, 1)[0]
need(q <= 8000, "q is too large")
count = 1
for _ in range(q):
    t = line().split()
    need(t and t[0] in ("new", "set", "add", "del", "get"), "bad operation")
    need(len(t) == {"new": 2, "set": 4, "add": 4, "del": 3, "get": 3}[t[0]], "wrong length")
    need(1 <= int(t[1]) <= count, "bad object")
    if t[0] == "new":
        count += 1
        need(count <= 3000, "too many objects")
        continue
    need(re.fullmatch(r"[A-Za-z]{1,20}", t[2]), "bad key")
    if len(t) == 4:
        need(-1000 <= int(t[3]) <= 1000, "value out of range")

need(AT == len(DATA), "extra lines at the end")
