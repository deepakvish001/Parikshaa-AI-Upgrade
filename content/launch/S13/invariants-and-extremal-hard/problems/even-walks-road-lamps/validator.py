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


n, m = ints(2, 1, 60000)
need(2 <= n <= 50000, "n is out of range")
seen = set()
for _ in range(m):
    u, v = ints(2, 1, n)
    need(u != v, "a road joins two different clubs")
    e = (min(u, v), max(u, v))
    need(e not in seen, "two clubs have at most one road")
    seen.add(e)
s = line().strip()
need(len(s) == m and set(s) <= set("01"), "s must have m characters 0 and 1")

need(AT == len(DATA), "extra lines at the end")
