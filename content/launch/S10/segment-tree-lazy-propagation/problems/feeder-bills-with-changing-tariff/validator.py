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


n, q = ints(2, 1, 3 * 10**4)
ints(n, 0, 1000)
asked = 0
for _ in range(q):
    row = [int(x) for x in line().split()]
    kind = row[0]
    need(kind in (1, 2, 3, 4) and len(row) == {1: 4, 2: 2, 3: 2, 4: 3}[kind], "bad event")
    if kind in (1, 4):
        need(1 <= row[1] <= row[2] <= n, "bad range")
    if kind == 1:
        need(0 <= row[3] <= 1000, "bad power")
    if kind == 2:
        need(0 <= row[1] <= 10, "bad tariff")
    if kind == 3:
        need(1 <= row[1] <= 10, "bad hours")
    asked += kind == 4
need(asked >= 1, "no collection")

need(AT == len(DATA), "extra lines at the end")
