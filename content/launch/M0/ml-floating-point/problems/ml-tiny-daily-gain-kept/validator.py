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
    n, d = ints(2, 1, 60000)
    total += n * d
    need(total <= 60000, "the sum of n * d is at most 60000")
    for _ in range(n):
        row = [float(x) for x in line().split()]
        need(len(row) == d and all(x == 0 or 1e-15 <= abs(x) <= 0.5 for x in row), "d gains of a fair size")
        need(min(row) >= 0 or max(row) <= 0, "one sign in a row")
        need(sum(abs(x) for x in row) <= 100, "sizes add up to at most 100")

need(AT == len(DATA), "extra lines at the end")
