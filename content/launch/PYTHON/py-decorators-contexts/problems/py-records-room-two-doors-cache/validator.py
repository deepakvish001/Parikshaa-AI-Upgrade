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


size, q = ints(2, 0)
need(size <= 1000 and 1 <= q <= 8000, "size or q is out of range")
for _ in range(q):
    p = line().split()
    if p[0] == "edit":
        need(len(p) == 2, "bad edit")
    elif p[0] == "info":
        need(len(p) == 2 and p[1] in ("front", "back"), "bad info")
    else:
        need(len(p) == 3 and p[0] in ("front", "back") and p[1] in ("doctor", "nurse", "guard", "visitor"), "bad request")

need(AT == len(DATA), "extra lines at the end")
