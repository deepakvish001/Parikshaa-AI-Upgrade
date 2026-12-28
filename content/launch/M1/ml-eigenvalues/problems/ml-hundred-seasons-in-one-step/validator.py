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
cells_, answers = 0, 0
for _ in range(t):
    n, q = ints(2, 1, 2000)
    need(n <= 60, "n is at most 60")
    cells_ += n * n
    answers += n * q
    for _ in range(n + 1):
        row = [float(v) for v in line().split()]
        need(len(row) == n and all(-1000 <= v <= 1000 for v in row), "n numbers from -1000 to 1000")
    need(any(row), "the first season is not empty")
    ints(q, 0, 10000000)
need(cells_ <= 10000 and answers <= 30000, "a sum is too large")

need(AT == len(DATA), "extra lines at the end")
