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
    n = ints(1, 1, 25000)[0]
    total += n
    row = line().split()
    need(len(row) == n and all(abs(float(z)) <= 100 for z in row), "n heights from -100 to 100")
    row = line().split()
    need(len(row) == n and all(0.1 <= float(z) <= 10 for z in row), "n weights from 0.1 to 10")
    if n > 1:
        row = line().split()
        need(len(row) == n - 1 and all(0 <= float(z) <= 10 for z in row), "n - 1 rises from 0 to 10")
        need(sum(float(z) for z in row) <= 1000.000001, "the sum of the rises is at most 1000")
need(total <= 25000, "the sum of n is at most 25000")

need(AT == len(DATA), "extra lines at the end")
