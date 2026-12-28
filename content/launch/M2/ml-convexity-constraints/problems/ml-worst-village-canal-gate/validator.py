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
cells = names = 0
for _ in range(t):
    m, q = ints(2, 1, 5000)
    cells += m * q
    names += m + q
    for count, top in ((m, 1000), (m, 100000), (q, 1000)):
        row = line().split()
        need(len(row) == count and all(-top <= float(v) <= top for v in row), "a row is too long or out of range")
        need(all(len(v.partition(".")[2]) <= 2 for v in row), "at most 2 decimals")
need(cells <= 9000000 and names <= 30000, "the case sizes add up to too much")

need(AT == len(DATA), "extra lines at the end")
