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


q, = ints(1, 1)
need(q <= 2000, "q is too large")
for _ in range(q):
    p = line().split()
    need(len(p) >= 2 and p[0] in "123", "bad line")
    op = p[1]
    need(op in ("put", "get", "sum", "best", "trial"), "bad operation")
    need(len(p) == {"put": 4, "trial": 4, "get": 3}.get(op, 2), "wrong number of values")
    if len(p) >= 3:
        need(-1000 <= int(p[2]) <= 1000, "slot out of range")
    if len(p) == 4:
        if p[0] == "3":
            need(p[3].isalpha() and p[3].islower() and len(p[3]) <= 6, "bad name")
        else:
            lim = 10**6 if p[0] == "1" else 10**12
            need(-lim <= int(p[3]) <= lim, "value out of range")

need(AT == len(DATA), "extra lines at the end")
