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
need(2 <= n <= 50000 and 1 <= q <= 30000, "n or q is out of range")
for i, x in enumerate(ints(n - 1, 1)):
    need(x < i + 2, f"cave {i + 2} must be dug from a smaller number")
crews, wet = set(), set()
for _ in range(q):
    row = ints(None, 0, 10**9)
    need(row[0] in (1, 2, 3, 4) and len(row) == (0, 4, 2, 2, 2)[row[0]], "a line must be 1 v a r, 2 v, 3 v or 4 v")
    v = row[1]
    need(1 <= v <= n, "the cave is out of range")
    if row[0] == 1:
        need(v not in crews and row[3] <= n, "a crew is there already, or r is above n")
        crews.add(v)
    elif row[0] == 2:
        need(v in crews, "no crew is there")
        crews.remove(v)
    elif row[0] == 3:
        need(v not in wet, "the cave is flooded already")
        wet.add(v)
    else:
        need(v in wet, "the cave is dry already")
        wet.remove(v)

need(AT == len(DATA), "extra lines at the end")
