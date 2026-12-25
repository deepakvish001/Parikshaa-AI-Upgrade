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


r, c = ints(2, 1, 200000)
need(3 <= r * c <= 200000, "r * c between 3 and 200000")
r1, c1 = ints(2, 1, 200000)
r2, c2 = ints(2, 1, 200000)
need(r1 <= r and r2 <= r and c1 <= c and c2 <= c, "diya outside the floor")
need((r1, c1) != (r2, c2), "the diyas must be on different squares")

need(AT == len(DATA), "extra lines at the end")
