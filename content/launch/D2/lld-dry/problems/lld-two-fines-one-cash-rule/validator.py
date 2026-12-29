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
span = {"step": (1, 100), "rate": (1, 50), "free": (0, 30), "library": (0, 365), "mess": (0, 365)}
asked = 0
for _ in range(q):
    what, *a = line().split(" ")
    if what == "asked":
        need(not a, "asked stands alone")
    elif what == "hostel":
        need(len(a) == 1 and 1 <= len(a[0]) <= 10 and all("a" <= c <= "z" for c in a[0]), "a hostel name")
    else:
        need(what in span and len(a) == 1 and a[0].isdigit(), "a command and its number")
        need(span[what][0] <= int(a[0]) <= span[what][1], "a number out of range")
    asked += what in ("asked", "library", "mess")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
