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


n, p, q = ints(3, 0, 10**9)
need(1 <= n, "n")
need(p <= min(n, 25000) and q <= min(n, 25000), "list sizes")
for count in (p, q):
    seen = set()
    for _ in range(count):
        d, v = ints(2, -10**4, 10**9)
        need(1 <= d <= n and d not in seen, "dish number")
        need(v != 0 and abs(v) <= 10**4, "value")
        seen.add(d)

need(AT == len(DATA), "extra lines at the end")
