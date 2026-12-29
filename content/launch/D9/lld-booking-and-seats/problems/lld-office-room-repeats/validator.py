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


q = ints(1, 1, 2000)[0]
for _ in range(q):
    name, *w = line().split(" ")
    named = name in ("room", "once", "every", "rota", "busy")
    need(name in ("room", "once", "every", "rota", "busy", "skip", "cancel", "free"), "a command")
    if named:
        need(w and 1 <= len(w[0]) <= 10 and w[0].isalpha() and w[0].islower() and w[0].isascii(), "a room name")
        w = w[1:]
    need(all(x.isdigit() and str(int(x)) == x for x in w), "whole numbers")
    a = [int(x) for x in w]
    size = {"room": 0, "once": 3, "every": 5, "busy": 1, "skip": 2, "cancel": 1, "free": 3}
    if name == "rota":
        need(len(a) >= 5 and 1 <= a[3] <= 10 and len(a) == 4 + a[3], "the rota's days")
        d = a[4:]
        need(d[-1] <= 60 and all(x < y for x, y in zip(d, d[1:])), "growing days")
    else:
        need(len(a) == size[name], "the numbers of a command")
    if name in ("once", "every", "rota"):
        need(1 <= a[0] <= 365 and 0 <= a[1] < a[2] <= 1440, "first, start or end")
    if name == "every":
        need(1 <= a[3] <= 30 and 1 <= a[4] <= 52, "gap or times")
    if name == "free":
        need(1 <= a[0] <= 2000 and 0 <= a[1] < a[2] <= 1440, "day, start or end")
    if name in ("skip", "cancel", "busy"):
        need(all(1 <= x <= 2000 for x in a), "number or day")

need(AT == len(DATA), "extra lines at the end")
