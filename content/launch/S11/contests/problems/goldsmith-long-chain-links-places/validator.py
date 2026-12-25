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


n, q = ints(2, 1, 10**9)
need(q <= 20000, "too many orders")
asked = 0
for i in range(q):
    row = [int(v) for v in line().split()]
    kind = row[0]
    need(kind in (1, 2, 3, 4), "bad type")
    need(len(row) == {1: 3, 2: 4, 3: 2, 4: 2}[kind], "bad order length")
    if kind <= 2:
        need(1 <= row[1] <= row[2] <= n, "bad stretch")
        if kind == 2:
            need(1 <= row[3] <= n - (row[2] - row[1] + 1) + 1, "bad k")
    else:
        need(1 <= row[1] <= n, "bad question")
        asked += 1
need(asked > 0, "no question")

need(AT == len(DATA), "extra lines at the end")
