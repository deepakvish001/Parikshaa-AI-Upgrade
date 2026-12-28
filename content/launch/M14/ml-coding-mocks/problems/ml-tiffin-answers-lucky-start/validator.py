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
    n, d, k, limit = ints(4, 1, 10000)
    need(d <= 6 and k <= 20 and limit <= 25, "d at most 6, k at most 20, limit at most 25")
    total += n
    for _ in range(n):
        row = [float(v) for v in line().split()]
        need(len(row) == d and all(abs(v) <= 100 and v * 2 == int(v * 2) for v in row), "a row of halves from -100 to 100")
    need(sum(ints(n, 0, 1000)) > 0, "some weight is above 0")
    row = [float(v) for v in line().split()]
    need(len(row) == k and all(0 <= v < 1 and v * 256 == int(v * 256) for v in row), "k marks in 256ths")
need(total <= 10000, "the sum of n is at most 10000")

need(AT == len(DATA), "extra lines at the end")
