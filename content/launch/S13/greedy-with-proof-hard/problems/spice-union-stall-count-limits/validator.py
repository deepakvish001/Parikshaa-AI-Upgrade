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


n, m = ints(2, 0, 6 * 10**4)
need(n >= 1, "there is at least one office")
need(m <= min(n, 10**4), "m is at most n and at most 10^4")
if n > 1:
    up = ints(n - 1, 1)
    for i, p in enumerate(up):
        need(p < i + 2, "a parent must be smaller than its office")
ints(n, -10**4, 10**4)
seen = set()
for _ in range(m):
    v, lo, hi = ints(3, 0, n)
    need(v >= 1, "an office number is at least 1")
    need(v not in seen, "an office has at most one rule")
    need(lo <= hi, "lo must not be larger than hi")
    seen.add(v)

need(AT == len(DATA), "extra lines at the end")
