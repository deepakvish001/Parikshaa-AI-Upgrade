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


days, fee, m = ints(3, 1, 10**9)
need(days <= 100000, "days is at most 100000")
need(m <= 75000, "m is at most 75000")
n = 0
for _ in range(m):
    w, k = ints(2, 1, 10**9)
    n += k
    need(n <= 75000, "at most 75000 drills in all")
    row = ints(2 * k, 1, days)
    for i in range(k):
        need(row[2 * i] <= row[2 * i + 1], "a drill must not end before it starts")

need(AT == len(DATA), "extra lines at the end")
