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


r, c, t = ints(3, 0, 5 * 10**5)
need(2 <= r <= 400 and 2 <= c <= 400, "r or c is out of range")
sr, sc, way = line().split()
need(1 <= int(sr) <= r and 1 <= int(sc) <= c, "the start is outside the floor")
need(way in ("NE", "NW", "SE", "SW"), "bad direction")
for _ in range(r):
    s = line()
    need(len(s) == c and set(s) <= set("01"), "a row must be c characters, each 0 or 1")

need(AT == len(DATA), "extra lines at the end")
