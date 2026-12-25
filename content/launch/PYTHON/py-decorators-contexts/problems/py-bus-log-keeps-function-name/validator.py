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
    part = line().split()
    need(part[0] in ("F", "S", "H"), "unknown request")
    need(len(part) == {"F": 2, "S": 3, "H": 2}[part[0]], "wrong number of fields")
    if part[0] == "H":
        need(part[1] in ("F", "S"), "unknown help")
    elif part[0] == "F":
        need(-100 <= int(part[1]) <= 1000, "km out of range")
    else:
        need(0 <= int(part[1]) <= 20 and 0 <= int(part[2]) <= 4, "seat out of range")

need(AT == len(DATA), "extra lines at the end")
