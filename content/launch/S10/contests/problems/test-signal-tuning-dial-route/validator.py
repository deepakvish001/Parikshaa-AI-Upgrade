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


n, m, D, a, b, s = ints(6, 0, 10**6)
need(1 <= n <= 30000, "n")
need(0 <= m <= 30000, "m")
need(1 <= D, "D")
need(1 <= a <= 1000 and 1 <= b <= 1000, "a, b")
need(1 <= s <= D, "s")
for i in range(m):
    u, v, t, c = ints(4, 1, 10**6)
    need(u <= n and v <= n and u != v, "towers")
    need(c <= D, "channel")

need(AT == len(DATA), "extra lines at the end")
