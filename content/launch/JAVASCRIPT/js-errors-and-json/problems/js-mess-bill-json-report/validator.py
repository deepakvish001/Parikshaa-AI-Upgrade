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


t = line().split()
h = int(t[0])
need(0 <= h <= 10 and len(t) == h + 1, "hidden")
n, total = ints(2, 0, 1000000)
need(n <= 500, "n")
for _ in range(n):
    t = line().split()
    m = int(t[6])
    p = int(t[7 + m])
    need(0 <= m <= 6 and 0 <= p <= 6 and len(t) == 8 + m + p, "row")
    for x in [t[3], t[4]] + t[8 + m:]:
        need(0 <= int(x) <= 1000000, "amount")

need(AT == len(DATA), "extra lines at the end")
