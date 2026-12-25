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


t, = ints(1, 1, 50)
total = 0
for _ in range(t):
    p = list(map(int, line().split()))
    s = p[0]
    need(1 <= s <= 5 and len(p) == 2 + 2 * s, "bad query")
    for i in range(s):
        need(0 <= p[1 + 2 * i] <= 10**9 and 1 <= p[2 + 2 * i] <= 10**9, "bad service")
    need(p[-1] >= 0, "bad k")
    total += p[-1]
need(total <= 2000, "k adds up to too much")

need(AT == len(DATA), "extra lines at the end")
