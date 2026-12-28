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
total = cells = 0
for _ in range(t):
    n, size, overlap = ints(3, 0, 20000)
    need(1 <= size <= 2000 and overlap < size, "size from 1 to 2000 and overlap below it")
    total += n
    if n:
        ints(n, 0, 99999)
        m, end = 1, size
        while end < n:
            m, end = m + 1, end + size - overlap
        cells += m * size
need(total <= 20000, "the sum of n is at most 20000")
need(cells <= 100000, "the windows hold at most 100000 values")

need(AT == len(DATA), "extra lines at the end")
