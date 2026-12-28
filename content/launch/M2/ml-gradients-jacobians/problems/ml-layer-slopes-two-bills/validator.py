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
total = answers = 0


def reals(k):
    row = [float(v) for v in line().split()]
    need(len(row) == k and all(-3 <= v <= 3 for v in row), "%d numbers from -3 to 3" % k)


for _ in range(t):
    L = ints(1, 1, 20)[0]
    before = first = None
    for i in range(L):
        rows, cols = ints(2, 1, 1000)
        need(before is None or cols == before, "a layer's inputs are the outputs of the one before")
        first = first or cols
        before = rows
        total += rows * cols
        reals(rows)
        for _ in range(rows):
            reals(cols)
    answers += before * first
need(total <= 60000 and answers <= 40000, "the sums are too large")

need(AT == len(DATA), "extra lines at the end")
