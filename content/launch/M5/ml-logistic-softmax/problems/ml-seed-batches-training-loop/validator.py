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
cells_, work, steps = 0, 0, 0
for _ in range(t):
    head = line().split(" ")
    need(len(head) == 6 and all(v.isdigit() for v in head[:5]), "n, d, batch, passes, shift and rate")
    n, d, batch, passes, shift = map(int, head[:5])
    need(1 <= n <= 20000 and 1 <= d <= 20 and 1 <= batch <= 20000 and 1 <= passes <= 300 and shift <= 10 ** 9, "sizes inside their limits")
    need(0.01 <= float(head[5]) <= 2, "rate from 0.01 to 2")
    cells_ += n * d
    work += n * d * passes
    steps += passes * ((n + batch - 1) // batch)
    need(sorted(ints(n, 0, n - 1)) == list(range(n)), "order holds every row number once")
    for _ in range(n):
        row = line().split(" ")
        need(len(row) == d + 1 and all(-10 <= float(v) <= 10 for v in row[:d]) and row[d] in ("0", "1"), "d clues and y")
need(cells_ <= 80000 and work <= 24000000 and steps <= 20000, "the sums over all cases are inside their limits")

need(AT == len(DATA), "extra lines at the end")
