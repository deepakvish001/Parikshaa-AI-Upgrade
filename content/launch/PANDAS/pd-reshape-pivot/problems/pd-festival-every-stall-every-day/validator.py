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


t = ints(1, 1)[0]
need(t <= 80, "t is too large")
for _ in range(t):
    n = ints(1, 1)[0]
    need(n <= 400, "too many receipts")
    ss = set()
    for _ in range(n):
        row = line().split()
        need(len(row) == 3 and row[1].isdigit() and row[2].isdigit(), "bad receipt")
        need(1 <= int(row[1]) <= 30 and 1 <= int(row[2]) <= 1000, "out of range")
        ss.add(row[0])
    need(len(ss) <= 8, "too many stalls")

need(AT == len(DATA), "extra lines at the end")
