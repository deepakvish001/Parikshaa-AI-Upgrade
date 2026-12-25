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


n, k = ints(2, 1, 10**9)
need(n <= 10**5 and k >= 2, "n or k out of range")
total = 0
for _ in range(n):
    row = line().split()
    need(all(t.isdigit() for t in row) and len(row) >= 2, "bad disc line")
    m = int(row[0])
    need(m == len(row) - 1, "wrong number of values")
    need(all(int(t) < k for t in row[1:]), "value out of range")
    total += m
need(total <= 10**5, "total length too large")

need(AT == len(DATA), "extra lines at the end")
