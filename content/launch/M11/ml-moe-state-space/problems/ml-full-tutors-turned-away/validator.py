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


t = ints(1, 1, 50)[0]
total = 0
def table(rows, cols, top, half):
    for _ in range(rows):
        row = [float(x) for x in line().split()]
        need(len(row) == cols and all(-top <= x <= top for x in row), "a row of numbers in range")
        if half:
            need(all(x * 2 == int(x * 2) for x in row), "scores are multiples of 0.5")
for _ in range(t):
    n, d, E, k, percent = ints(5, 1, 10000)
    need(d <= 4 and k <= E <= 12 and percent <= 400, "sizes")
    total += n
    table(n, d, 100, False)
    table(n, E, 1000, True)
    table(2 * E, d, 100, False)
need(total <= 10000, "the sum of n is at most 10000")

need(AT == len(DATA), "extra lines at the end")
