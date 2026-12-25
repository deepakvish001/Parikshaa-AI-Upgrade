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


D, A, m = ints(3)
need(1 <= D <= 10**18, "D out of range")
need(1 <= A <= 6, "A out of range")
need(0 <= m <= min(200, D), "m out of range")
seen = set()
for _ in range(m):
    x, t = ints(2)
    need(1 <= x <= D, "a fixed day out of range")
    need(0 <= t <= 2, "a kind out of range")
    need(x not in seen, "a fixed day twice")
    seen.add(x)

need(AT == len(DATA), "extra lines at the end")
