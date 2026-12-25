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
dumps = 0
for _ in range(q):
    p = line().split()
    need(len(p) >= 2 and p[0] in "1234", "bad line")
    if p[1] == "push":
        need(len(p) == 3, "push needs a value")
        if p[0] == "1":
            need(p[2].isalpha() and p[2].islower() and len(p[2]) <= 8, "bad name")
        else:
            need(-10**6 <= int(p[2]) <= 10**6, "number out of range")
    else:
        need(len(p) == 2 and p[1] in ("take", "look", "count", "dump"), "bad operation")
        dumps += p[1] == "dump"
need(dumps <= 200, "too many dumps")

need(AT == len(DATA), "extra lines at the end")
