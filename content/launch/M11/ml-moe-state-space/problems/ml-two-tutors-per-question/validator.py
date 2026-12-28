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


t = ints(1, 1, 40)[0]
total = 0
def table(rows, cols, half):
    for _ in range(rows):
        row = line().split()
        need(len(row) == cols and all(-100 <= float(x) <= 100 for x in row), "a row of numbers from -100 to 100")
        if half:
            need(all(float(x) * 2 == int(float(x) * 2) for x in row), "multiples of 0.5")
for _ in range(t):
    n, d, E, m, k = ints(5, 1, 8000)
    need(d <= 8 and m <= 8 and k <= E <= 32, "sizes")
    total += n
    table(n, d, True)
    table(d, E, True)
    table(E * d, m, False)
need(total <= 8000, "the sum of n is at most 8000")

need(AT == len(DATA), "extra lines at the end")
