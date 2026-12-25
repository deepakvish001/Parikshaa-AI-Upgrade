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


n, q, w, l = ints(4, 1, 10**9)
need(n <= 3 * 10**4 and q <= 3 * 10**4, "n and q are at most 30000")
need(l < w, "l must be smaller than w")
prev = 0
for _ in range(n):
    a, b = ints(2, 1, 10**9)
    need(a <= b, "a visit must not end before it begins")
    need(a > prev, "visits must be in order and not overlap")
    prev = b
for s in ints(q, 1, 10**9):
    need(s > prev, "a question must be after the last visit")

need(AT == len(DATA), "extra lines at the end")
