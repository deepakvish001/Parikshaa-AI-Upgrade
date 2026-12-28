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
total = rules = 0
for _ in range(t):
    n, m, base = ints(3, 0, 100000)
    need(n >= 1 and 1 <= base <= 1000, "n is at least 1 and base from 1 to 1000")
    total += n
    rules += m
    need(total <= 100000 and rules <= 20000, "the sums of n and m are limited")
    ints(n, 0, base - 1)
    seen = set()
    for r in range(m):
        pair = tuple(ints(2, 0, base + r - 1))
        need(pair not in seen, "a pair is in the table twice")
        seen.add(pair)

need(AT == len(DATA), "extra lines at the end")
