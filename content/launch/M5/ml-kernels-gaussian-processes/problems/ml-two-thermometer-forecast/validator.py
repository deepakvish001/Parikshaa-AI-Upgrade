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


c = ints(1, 1, 60)[0]
for _ in range(c):
    head = line().split()
    need(len(head) == 6, "n m mu s ell extra")
    n, m = int(head[0]), int(head[1])
    mu, s, ell, extra = [float(x) for x in head[2:]]
    need(1 <= n <= 500 and 1 <= m <= 10000, "a size is out of range")
    need(-50 <= mu <= 60 and 0.1 <= s <= 100 and 0.1 <= ell <= 100 and 0.01 <= extra <= 100, "a setting is out of range")
    for size, lo, hi in ((n, 0, 1000), (n, -50, 60), (n, 0.01, 100), (m, 0, 1000)):
        row = line().split()
        need(len(row) == size and all(lo <= float(x) <= hi for x in row), "a row has a wrong length or a value out of range")

need(AT == len(DATA), "extra lines at the end")
