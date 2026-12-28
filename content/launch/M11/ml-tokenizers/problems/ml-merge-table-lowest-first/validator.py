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
rows = total = 0
for _ in range(t):
    m, w = ints(2, 1, 3000)
    rows += m
    pairs = set()
    for _ in range(m):
        a, b, c = ints(3, 0, 99999)
        need(c >= 256, "made is at least 256")
        pairs.add((a, b))
    need(len(pairs) == m, "the pairs of a table are different")
    for _ in range(w):
        row = [int(x) for x in line().split()]
        need(len(row) >= 2 and 1 <= row[0] <= 60 and len(row) == 1 + row[0], "a length from 1 to 60 and that many symbols")
        need(all(0 <= x <= 255 for x in row[1:]), "symbols from 0 to 255")
        total += row[0]
need(rows <= 30000 and total <= 30000, "the sums are at most 30000")

need(AT == len(DATA), "extra lines at the end")
