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


t = ints(1, 1, 10)[0]
rows = fresh = 0
for _ in range(t):
    n, d, m = ints(3, 1, 10000)
    need(n >= 2 and d <= 6 and m <= 2000, "n, d and m in range")
    rows += n
    fresh += m
    marks = set()
    for _ in range(n):
        x = line().split()
        need(len(x) == d + 1 and x[-1] in ("0", "1") and all(-20000 <= float(v) <= 20000 for v in x), "d numbers and a mark")
        marks.add(x[-1])
    need(len(marks) == 2, "both marks are there")
    for _ in range(m):
        x = line().split()
        need(len(x) == d and all(-20000 <= float(v) <= 20000 for v in x), "d numbers")
need(rows <= 10000 and fresh <= 2000, "the sums of n and m are in range")

need(AT == len(DATA), "extra lines at the end")
