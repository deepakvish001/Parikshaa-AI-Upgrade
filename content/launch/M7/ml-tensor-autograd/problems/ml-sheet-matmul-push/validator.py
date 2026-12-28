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


def page(most):
    row = [int(x) for x in line().split()]
    need(1 <= len(row) <= most + 1 and row[0] == len(row) - 1 and all(1 <= s <= 300 for s in row[1:]), "a shape")
    size = 1
    for s in row[1:]:
        size *= s
    vals = line().split()
    need(len(vals) == size and all(-50 <= float(x) <= 50 for x in vals), "the numbers of a page from -50 to 50")
    return row[1:], size


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 2 and -50 <= float(row[0]) <= 50 and row[1] in ("0", "1"), "old and same")
    sa, na = page(2)
    sb, nb = (sa, 0) if row[1] == "1" else page(2)
    need(len(sa) >= 1 and len(sb) >= 1 and sa[-1] == sb[0], "the inner sizes must be equal")
    sc, _ = page(1)
    need(sc == sb[1:], "c has the last size of the product")
    ss, ns = page(2)
    need(ss == sa[:-1] + sb[1:], "seed has the shape of the product")
    total += na + nb + ns
need(total <= 200000, "at most 200000 numbers in all")

need(AT == len(DATA), "extra lines at the end")
