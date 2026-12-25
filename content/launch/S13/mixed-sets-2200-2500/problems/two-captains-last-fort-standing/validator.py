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


m, k = ints(2, 0, 30000)
need(m >= 1, "m is at least 1")
forts = 0
for _ in range(m):
    forts += ints(2, 1, 10**6)[1]
for _ in range(k):
    row = line().split()
    need(len(row) == 2 and row[0] in ("A", "B") and row[1].isdigit(), "an order is a letter A or B and a number")
    need(1 <= int(row[1]) <= 10**6 and str(int(row[1])) == row[1], "turns are from 1 to 10^6")
    forts -= int(row[1])
need(forts == 1, "all turns together must be one less than all forts")

need(AT == len(DATA), "extra lines at the end")
