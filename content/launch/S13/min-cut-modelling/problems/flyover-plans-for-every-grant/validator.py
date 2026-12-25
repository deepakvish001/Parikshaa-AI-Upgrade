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


n, m, q = ints(3, 0, 50000)
need(1 <= n <= 150, "n must be from 1 to 150")
need(m <= 800, "m must be at most 800")
need(q >= 1, "q must be at least 1")
ints(n, -10**9, 10**9)
ints(n, 1, 10**4)
for _ in range(m):
    u, v = ints(2, 1, n)
    need(u != v, "a rule joins two different flyovers")
ints(q, 0, 10**6)

need(AT == len(DATA), "extra lines at the end")
