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


n, m, k = ints(3, 1)
need(n <= 12 and m <= 6 and k <= 6, "a number is too large")
for _ in range(n):
    row = line()
    need(len(row) == m and set(row) <= set(".#"), "a row of the estate is wrong")
if m > 1:
    for _ in range(n):
        ints(m - 1, 0, 10**9)
for _ in range(n - 1):
    ints(m, 0, 10**9)

need(AT == len(DATA), "extra lines at the end")
