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
need(2 <= n <= 50000 and 1 <= q <= 40000, "n or q is out of range")
for i, x in enumerate(ints(n - 1, 1)):
    need(x < i + 2, f"p_{i + 2} must be smaller than {i + 2}")
ints(n - 1, 1, 1000)
asked, here = 0, [0] * (n + 1)
for _ in range(q):
    row = ints()
    need(row[0] in (1, 2, 3) and len(row) == (0, 3, 3, 2)[row[0]], "a line must be 1 v x, 2 v y or 3 v")
    need(1 <= row[1] <= n, "a cave is out of range")
    if row[0] == 1:
        need(row[2] != 0 and abs(row[2]) <= 1000, "x is out of range")
        here[row[1]] += row[2]
        need(here[row[1]] >= 0, "more miners go home than there are")
    elif row[0] == 2:
        need(row[1] > 1, "cave 1 has no tunnel upwards")
        need(1 <= row[2] <= 1000, "y is out of range")
    else:
        asked += 1
need(asked > 0, "no line of kind 3")

need(AT == len(DATA), "extra lines at the end")
