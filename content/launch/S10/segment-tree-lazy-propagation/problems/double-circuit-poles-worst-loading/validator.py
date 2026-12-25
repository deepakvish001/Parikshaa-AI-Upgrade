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
ints(n, -10**5, 10**5)
ints(n, -10**5, 10**5)
asked = 0
for _ in range(q):
    row = [int(x) for x in line().split()]
    kind = row[0]
    need(kind in (1, 2, 3, 4) and len(row) == {1: 5, 2: 3, 3: 4, 4: 3}[kind], "bad action")
    if kind in (1, 3):
        need(row[1] in (1, 2), "bad circuit")
    at = 2 if kind in (1, 3) else 1
    need(1 <= row[at] <= row[at + 1] <= n, "bad range")
    if kind == 1:
        need(abs(row[4]) <= 10**5, "bad x")
    asked += kind == 4
need(asked >= 1, "no report")

need(AT == len(DATA), "extra lines at the end")
