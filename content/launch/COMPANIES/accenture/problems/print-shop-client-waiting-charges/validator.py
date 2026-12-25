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


n, m, s = ints(3, 0, 6 * 10**4)
need(1 <= n <= m <= 6 * 10**4, "n or m out of range")
need(s <= 100, "s out of range")
ints(n, 1, 100)
seen = set()
for _ in range(m):
    c, t = ints(2, 1, 6 * 10**4)
    need(c <= n and t <= 100, "file out of range")
    seen.add(c)
need(len(seen) == n, "a client has no file")

need(AT == len(DATA), "extra lines at the end")
