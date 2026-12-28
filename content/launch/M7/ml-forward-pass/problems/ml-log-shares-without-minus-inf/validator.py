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
    n, c = ints(2, 1, 5000)
    need(c <= 1000, "c is at most 1000")
    total += n * c
    rows = [line().split() for _ in range(n)]
    for row in rows:
        need(len(row) == c and all(s == "-inf" or -10000 <= float(s) <= 10000 for s in row), "c scores from -10000 to 10000 or -inf")
    y = ints(n, 0, c - 1)
    need(all(row[k] != "-inf" for row, k in zip(rows, y)), "the right class is allowed")
need(total <= 40000, "the sum of n * c is at most 40000")

need(AT == len(DATA), "extra lines at the end")
