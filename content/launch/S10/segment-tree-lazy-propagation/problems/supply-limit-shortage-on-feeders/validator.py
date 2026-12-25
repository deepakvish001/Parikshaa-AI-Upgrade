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


n, q = ints(2, 1, 30000)
ints(n, 0, 10**8)
asked = 0
for _ in range(q):
    row = line().split()
    need(len(row) >= 3 and row[0] in ("1", "2") and len(row) == (4 if row[0] == "1" else 3), "bad operation")
    l, r = int(row[1]), int(row[2])
    need(1 <= l <= r <= n, "bad range")
    if row[0] == "1":
        need(0 <= int(row[3]) <= 10**8, "bad limit")
    else:
        asked += 1
need(asked > 0, "no question")

need(AT == len(DATA), "extra lines at the end")
