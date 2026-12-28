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


def reading(v):
    return v == "nan" or 0 <= float(v) <= 100


t = ints(1, 1, 8)[0]
total = 0
for _ in range(t):
    district, n, m, p = ints(4, 0, 9999)
    if district == 0:
        need(8 <= n <= 40 and 1 <= m <= 40 and 1 <= p <= 6, "district 0 has 8 to 40 training farms and 1 to 40 new ones")
    else:
        need(600 <= n <= 3000 and 200 <= m <= 1000 and 3 <= p <= 6, "a real district has 600 to 3000 training farms and 200 to 1000 new ones")
    total += n + m
    for i in range(n + m):
        row = line().split()
        need(len(row) == (p + 1 if i < n else p) and all(reading(v) for v in row[:p]), "p readings from 0 to 100 or nan")
        if i < n:
            need(0 <= float(row[p]) <= 100, "a yield from 0 to 100")
            if district == 0:
                need(float(row[p]) == (40 if row[0] == "nan" or float(row[0]) > 50 else 20), "district 0 has no luck")
need(total <= 12000, "the sum of n and m is at most 12000")

need(AT == len(DATA), "extra lines at the end")
