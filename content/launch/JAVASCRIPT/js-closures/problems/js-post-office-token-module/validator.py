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


k, cap, q = ints(3, 1)
need(k <= 50 and cap <= 1000 and q <= 20000, "a size is too large")
for _ in range(q):
    p = line().split()
    need(p[0] in ("b", "s", "l", "x") and len(p) == (3 if p[0] in ("b", "x") else 2), "bad operation")
    need(1 <= int(p[1]) <= k, "no such counter")
    if len(p) == 3:
        need((1 if p[0] == "b" else 0) <= int(p[2]) <= 1000, "value out of range")

need(AT == len(DATA), "extra lines at the end")
