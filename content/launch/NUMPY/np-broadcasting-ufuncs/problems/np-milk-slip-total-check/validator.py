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


t, = ints(1, 1, 100)
total = 0
def money(limit):
    words = line().split()
    out = []
    for w in words:
        a, dot, b = w.partition(".")
        need(a.isdigit() and len(b) <= 2 and (b.isdigit() or not dot), "bad amount")
        need(float(w) <= limit, "amount too large")
        out.append(w)
    return out
for _ in range(t):
    f, k = ints(2, 1, 300)
    total += f * k
    for _ in range(f):
        need(len(money(500)) == k, "wrong number of cans")
    need(len(money(200000)) == f, "wrong number of totals")
need(total <= 40000, "too many cans")

need(AT == len(DATA), "extra lines at the end")
