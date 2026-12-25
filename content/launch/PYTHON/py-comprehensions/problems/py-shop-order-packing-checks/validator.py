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


m, q = ints(2, 1)
need(m <= 1000 and q <= 20000, "m or q is too large")
ints(m, 0, 1)
ints(m, 0, 1)
total = 0
for _ in range(q):
    row = [int(x) for x in line().split()]
    need(len(row) >= 1 and row[0] == len(row) - 1, "wrong order length")
    need(all(1 <= x <= m for x in row[1:]), "code out of range")
    total += row[0]
need(total <= 100000, "too many items")

need(AT == len(DATA), "extra lines at the end")
