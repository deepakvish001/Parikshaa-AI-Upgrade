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


n, d, w = ints(3, 0)
need(1 <= n <= 10**5 and 1 <= d <= 720 and w <= 10**6, "limits")
t = line().split()
need(len(t) == n, "count of times")
for x in t:
    need(len(x) == 5 and x[2] == ":" and x[:2].isdigit() and x[3:].isdigit(), "shape")
    h, m = int(x[:2]), int(x[3:])
    need(m < 60 and (18 <= h <= 23 or 0 <= h <= 5), "not at night")

need(AT == len(DATA), "extra lines at the end")
