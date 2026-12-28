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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n, deadline, lost_max, slow_max, gap_max, least = ints(6, 0, 30000)
    need(n >= 1 and 1 <= deadline <= 9999 and lost_max <= 99 and 1 <= slow_max <= 9999, "limits in range")
    need(gap_max <= 9999 and 1 <= least <= 1000, "limits in range")
    total += n
    ints(n, 0, 199)
    ints(n, 0, 9999)
    ints(n, 0, 9999)
    new = ints(n, -1, 9999)
    ms = ints(n, -1, 9999)
    need(all((a == -1) == (b == -1) for a, b in zip(new, ms)), "new is -1 exactly when ms is -1")
need(total <= 30000, "the sum of n is at most 30000")

need(AT == len(DATA), "extra lines at the end")
