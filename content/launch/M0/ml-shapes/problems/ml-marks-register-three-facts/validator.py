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


import json


def shape_of(x):
    if not isinstance(x, list):
        need(type(x) is int and 0 <= x <= 100, "a mark is a whole number from 0 to 100")
        return ()
    if not x:
        return (0,)
    inner = {shape_of(y) for y in x}
    need(len(inner) == 1, "all the lists at one level have the same shape")
    return (len(x),) + inner.pop()


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    shape = shape_of(json.loads(line()))
    need(len(shape) <= 4, "at most 4 axes")
    size = 1
    for s in shape:
        size *= s
    total += size
need(total <= 20000, "at most 20000 numbers in all")

need(AT == len(DATA), "extra lines at the end")
