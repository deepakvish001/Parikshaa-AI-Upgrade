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


k, m = ints(2, 1)
need(k <= 18 and m <= 2 * 10**4, "k or m is too large")
ints(k, 1, 10**6)
for _ in range(m):
    row = ints(None, 1)
    need(row[0] == len(row) - 1 and row[0] <= k, "the count does not fit")
    need(max(row[1:]) <= k and len(set(row[1:])) == row[0], "departments must be different numbers up to k")

need(AT == len(DATA), "extra lines at the end")
