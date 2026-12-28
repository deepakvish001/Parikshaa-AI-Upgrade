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
    n, limit = ints(2, 1, 1000000)
    total += n
    need(total <= 2000, "the sum of n is at most 2000")
    before = 0
    for _ in range(n):
        a, p, g = ints(3, 0, 1000000000)
        need(a >= before, "arrivals never fall")
        need(1 <= p <= 100000 and 1 <= g <= 100000, "prompt and need from 1 to 100000")
        need(p + g <= limit, "each request fits alone")
        before = a

need(AT == len(DATA), "extra lines at the end")
