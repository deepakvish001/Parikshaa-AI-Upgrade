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


q = ints(1, 1)[0]
need(q <= 1000, "too many coaches")
for _ in range(q):
    p = list(map(int, line().split()))
    need(len(p) >= 3 and p[0] in (1, 2) and len(p) == 2 + p[0], "bad row")
    need(10 <= p[1] <= 60 and 1 <= p[2] <= 999, "bad seats or route")
    need(p[0] == 1 or 16 <= p[3] <= 30, "bad temp")

need(AT == len(DATA), "extra lines at the end")
