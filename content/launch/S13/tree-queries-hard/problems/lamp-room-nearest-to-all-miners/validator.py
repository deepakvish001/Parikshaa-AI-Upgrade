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


n, q = ints(2)
need(2 <= n <= 50000 and 1 <= q <= 50000, "n or q is out of range")
for i, x in enumerate(ints(n - 1, 1)):
    need(x < i + 2, f"cave {i + 2} must be dug from a smaller number")
asked = 0
for _ in range(q):
    row = ints(None, 1)
    need(row[0] in (1, 2, 3) and len(row) == (0, 4, 3, 1)[row[0]], "a line must be 1 u v x, 2 v x or 3")
    need(row[0] == 3 or max(row[1:-1]) <= n, "a cave is out of range")
    need(row[-1] <= 10**5, "x is above 10^5")
    asked += row[0] == 3
need(asked > 0, "no line of the third kind")

need(AT == len(DATA), "extra lines at the end")
