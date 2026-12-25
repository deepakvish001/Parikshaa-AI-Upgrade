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


n, q = ints(2, 1)
need(n <= 100 and q <= 2000, "n or q is too large")
ints(n, 0, 100000)
total = 0
import sys as _s
for _ in range(q):
    row = list(map(int, line().split()))
    need(1 <= row[0] <= 100 and len(row) == 2 * row[0] + 1, "bad order line")
    need(all(-1000 <= x <= 100000 for x in row[1:]), "value out of range")
    total += row[0]
need(total <= 10000, "too many lines")

need(AT == len(DATA), "extra lines at the end")
