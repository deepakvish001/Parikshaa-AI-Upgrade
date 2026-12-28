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


def value(x, gap):
    if gap and x == "nan":
        return 0
    body = x[1:] if x[:1] == "-" else x
    a, dot, b = body.partition(".")
    need(a.isdigit() and (not dot or (b.isdigit() and len(b) <= 2)), repr(x) + " is not a number with at most 2 decimals")
    v = float(x)
    need(abs(v) <= 10000 and not (v == 0 and x[0] == "-"), "a value from -10000 to 10000, no minus before zero")
    return v


t = ints(1, 1, 60)[0]
total = 0
long = 0
for _ in range(t):
    n, c, copies, most = ints(4, 0, 1000000)
    need(1 <= n <= 20000 and 1 <= c <= 12 and copies >= 1 and most <= 100, "n, c, copies, most")
    total += n * c
    long += n * c * copies
    need(total <= 100000 and long <= 20000000, "the table is too large")
    lows, highs = line().split(), line().split()
    need(len(lows) == c and len(highs) == c, "c limits")
    need(all(value(a, False) <= value(b, False) for a, b in zip(lows, highs)), "low is at most high")
    for _ in range(n):
        row = line().split()
        need(len(row) == c, "c values")
        for x in row:
            value(x, True)

need(AT == len(DATA), "extra lines at the end")
