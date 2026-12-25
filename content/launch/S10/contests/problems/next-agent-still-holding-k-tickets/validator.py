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


n, q = ints(2, 1, 25000)
ints(n, 0, 10**6)
asked = 0
for _ in range(q):
    row = line().split()
    need(row and row[0] in ("1", "2", "3"), "an event starts with 1, 2 or 3")
    need(len(row) == (3 if row[0] == "3" else 4), "wrong number of values")
    if row[0] == "3":
        asked += 1
        need(1 <= int(row[1]) <= n and 1 <= int(row[2]) <= 10**11, "p or k out of range")
    else:
        need(1 <= int(row[1]) <= int(row[2]) <= n and 1 <= int(row[3]) <= 10**6, "l, r or v out of range")
need(asked >= 1, "at least one event of type 3")

need(AT == len(DATA), "extra lines at the end")
