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
reals = fakes = 0
for _ in range(t):
    n, m = ints(2, 1, 20000)
    reals += n
    fakes += m
    for size in (n, m):
        row = line().split()
        need(len(row) == size and all(-1000 <= float(x) <= 1000 and len(x.partition(".")[2]) <= 4 for x in row), "scores from -1000 to 1000 with at most 4 decimals")
need(reals <= 20000 and fakes <= 20000, "the sums of n and m are at most 20000")

need(AT == len(DATA), "extra lines at the end")
