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


def table(r, c):
    global total
    total += r * c
    need(total <= 110000, "at most 110000 numbers in all")
    rows = []
    for _ in range(r):
        row = [round(float(v) * 1000) for v in line().split()]
        need(len(row) == c and all(-5000 <= v <= 5000 for v in row), "the right count of numbers from -5 to 5")
        rows += row
    return rows


for _ in range(t):
    L, n, b, m = ints(4, 0, 20000)
    need(1 <= L <= 8 and m <= L and n >= 1 and 2 <= b <= 8, "L, n, b and m in range")
    d = ints(L + 1, 1, 64)
    table(n, d[0])
    for l in range(L):
        w = table(d[l], d[l + 1])
        big = max(abs(v) for v in w)
        top = 2 ** (b - 1) - 1
        need(big == 0 or all(2 * abs(v) * top % (2 * big) != big for v in w), "no exact half")
        table(1, d[l + 1])

need(AT == len(DATA), "extra lines at the end")
