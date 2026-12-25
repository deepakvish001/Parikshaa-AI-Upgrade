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


q = ints(1, 1, 4 * 10**4)[0]
last, visits = 0, 0
for i in range(q):
    t, u, g = ints(3, 0, 10**9)
    need(t >= last, "times must not decrease")
    need(u <= 10**6, "urgency is at most 10^6")
    need(g <= 1, "g is 0 or 1")
    need(u > 0 or g == 0, "a visit has g = 0")
    last = t
    visits += u == 0
need(visits >= 1, "there is at least one visit")

need(AT == len(DATA), "extra lines at the end")
