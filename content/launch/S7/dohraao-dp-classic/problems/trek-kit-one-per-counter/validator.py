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


c, B = ints(2, 1, 2000)
need(c <= 50, "too many counters")
total = 0
for _ in range(c):
    row = ints(None, 0, 10**4)
    k = row[0]
    need(k >= 1 and len(row) == 2 * k + 1, "a counter is k and then k pairs")
    total += k
    need(all(1 <= p <= 2000 for p in row[1::2]), "rent out of range")
need(total <= 500, "more than 500 items")

need(AT == len(DATA), "extra lines at the end")
