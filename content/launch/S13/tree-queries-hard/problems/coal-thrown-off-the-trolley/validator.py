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
need(2 <= n <= 60000 and 1 <= q <= 30000, "n or q is out of range")
for i, x in enumerate(ints(n - 1, 1)):
    need(x < i + 2, f"cave {i + 2} must be dug from a smaller number")
asked = 0
for _ in range(q):
    row = ints(None, 0)
    need(row[0] in (1, 2) and len(row) == (5 if row[0] == 1 else 4), "a line must be 1 u v a c or 2 u v x")
    need(1 <= min(row[1:3]) and max(row[1:3]) <= n, "a cave is out of range")
    need(max(row[3:]) <= 10**9, "a number of tonnes is above 10^9")
    asked += row[0] == 2
need(asked > 0, "no line of the second kind")

need(AT == len(DATA), "extra lines at the end")
