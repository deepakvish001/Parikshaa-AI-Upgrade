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


t = ints(1, 1, 20)[0]
for _ in range(t):
    seed, kind, n, d, m = ints(5, 0, 10 ** 9)
    need(kind <= 3 and 5 <= n <= 20 and 1 <= d <= 120 and 5 <= m <= 100, "the sizes of the ticket")
    for i in range(n + m):
        row = line().split(" ")
        need(len(row) == d + (i < n), "the count of numbers in a row")
        need(all(-10000 < float(v) < 10000 for v in row), "every number between -10000 and 10000")

need(AT == len(DATA), "extra lines at the end")
