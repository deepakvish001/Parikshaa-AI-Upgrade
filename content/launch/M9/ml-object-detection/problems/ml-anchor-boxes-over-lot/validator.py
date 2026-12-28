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
    rows, cols, stride, ns, nr = ints(5, 1, 200)
    need(stride <= 128 and ns <= 6 and nr <= 6, "stride, S and R in range")
    total += rows * cols * ns * nr
    row = line().split()
    need(len(row) == ns and all(1 <= float(x) <= 1000 for x in row), "S scales from 1 to 1000")
    row = line().split()
    need(len(row) == nr and all(0.1 <= float(x) <= 10 for x in row), "R ratios from 0.1 to 10")
need(total <= 15000, "at most 15000 anchors in all")

need(AT == len(DATA), "extra lines at the end")
