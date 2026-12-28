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
ks = ds = work = 0
for _ in range(t):
    k, m, d, fee, scrap = ints(5, 0, 5000)
    need(k >= 1 and 1 <= m <= 3000 and 1 <= d <= 3000, "k, sacks and days in range")
    need(fee <= 50 and scrap <= 1000, "fee and scrap in range")
    ks += k
    ds += d
    work += m * d
    ints(k, 0, 1000)
need(ks <= 20000 and ds <= 6000 and work <= 9000000, "the sums are in range")

need(AT == len(DATA), "extra lines at the end")
