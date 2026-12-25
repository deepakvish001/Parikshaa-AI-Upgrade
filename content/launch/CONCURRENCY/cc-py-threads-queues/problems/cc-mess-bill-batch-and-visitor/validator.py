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


q, = ints(1, 1)
need(q <= 100, "q is too large")
for _ in range(q):
    row = [int(w) for w in line().split()]
    need(len(row) >= 2 and row[0] in (1, 2), "bad line")
    if row[0] == 1:
        need(len(row) == 2, "bad single")
    else:
        need(len(row) >= 3 and 1 <= row[2] <= 20 and len(row) == 3 + row[2], "bad batch")
    need(all(-1000 <= x <= 1000 for x in row[1:2] + row[3:]), "bad amount")

need(AT == len(DATA), "extra lines at the end")
