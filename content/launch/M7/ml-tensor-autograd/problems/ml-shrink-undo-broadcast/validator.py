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


def shape():
    row = [int(x) for x in line().split()]
    need(1 <= len(row) and row[0] == len(row) - 1 and all(1 <= s <= 100000 for s in row[1:]), "a shape: its number of axes, then the sizes")
    return row[1:]


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    big = shape()
    need(1 <= len(big) <= 5, "1 to 5 axes")
    size = 1
    for s in big:
        size *= s
    total += size
    row = line().split()
    need(len(row) == size and all(-100 <= float(x) <= 100 for x in row), "the numbers of slope from -100 to 100")
    small = shape()
    need(len(small) <= len(big), "the small shape has no more axes")
    for a, b in zip(reversed(small), reversed(big)):
        need(a == 1 or a == b, "the small shape must stretch to the big one")
need(total <= 100000, "at most 100000 numbers in all")

need(AT == len(DATA), "extra lines at the end")
