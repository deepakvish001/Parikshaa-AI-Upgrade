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


import datetime
t, = ints(1, 1, 150)
total = 0
for _ in range(t):
    k, = ints(1, 0, 3000)
    total += k
    seen = []
    for _ in range(k):
        a, b = line().split()
        d = datetime.date.fromisoformat(a)
        need(datetime.date(2020, 1, 1) <= d <= datetime.date(2028, 12, 31) and (b == "-" or 0 <= int(b) <= 500), "bad row")
        seen.append(d)
    need(not seen or (max(seen) - min(seen)).days < 1095, "dates too far apart")
need(total <= 3000, "too many rows")

need(AT == len(DATA), "extra lines at the end")
