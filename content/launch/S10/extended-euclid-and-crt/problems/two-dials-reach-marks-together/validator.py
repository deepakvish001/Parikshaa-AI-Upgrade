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


T = ints(1, 1, 10**4)[0]
for _ in range(T):
    m, a, s, u, n, b, t, v = ints(8, 0)
    need(1 <= m <= 10**9 and 1 <= n <= 10**9, "m and n are 1 to 10^9")
    need(a < m and s < m and u < m, "a, s, u are below m")
    need(b < n and t < n and v < n, "b, t, v are below n")

need(AT == len(DATA), "extra lines at the end")
