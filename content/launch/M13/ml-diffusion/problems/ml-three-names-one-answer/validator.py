import sys
from decimal import Decimal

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
    N, D = ints(2, 1, 2000)
    total += N * D
    for _ in range(N):
        row = line().split()
        need(len(row) == 2 and row[0] in ("0", "1", "2"), "kind is 0, 1 or 2")
        share = float(row[1])
        need(0 <= share <= 1, "share from 0 to 1")
        exact = Decimal(row[1])
        for gap in (exact, 1 - exact):
            need(not Decimal("0.0000001") < gap < Decimal("0.0001"), "share too near the rule's limit")
        for _ in range(2):
            row = line().split()
            need(len(row) == D and all(-10 <= float(x) <= 10 for x in row), "D values from -10 to 10")
need(total <= 20000, "the sum of N * D is at most 20000")

need(AT == len(DATA), "extra lines at the end")
