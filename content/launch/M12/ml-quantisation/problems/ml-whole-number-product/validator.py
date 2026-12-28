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
cells = steps = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 8, "eight numbers")
    n, k, m, za, zb, zo, mult, shift = map(int, row)
    need(all(1 <= v <= 4000 for v in (n, k, m)), "n, k and m from 1 to 4000")
    need(all(-128 <= v <= 127 for v in (za, zb, zo)), "zero points are codes")
    need(1 <= mult < 2 ** 31 and 1 <= shift <= 46, "mult below 2^31 and shift from 1 to 46")
    cells += (n + m) * k
    steps += n * k * m
    need(cells <= 150000 and steps <= 120000000, "the total size")
    for _ in range(n):
        ints(k, -128, 127)
    for _ in range(k):
        ints(m, -128, 127)
    ints(m, -1000000000, 1000000000)

need(AT == len(DATA), "extra lines at the end")
