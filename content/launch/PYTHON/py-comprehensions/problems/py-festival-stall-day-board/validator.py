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


d, = ints(1, 1)
need(d <= 5000, "too many days")
total = 0
for _ in range(d):
    k, = ints(1, 0)
    total += k
    need(total <= 40000, "too many stalls")
    for _ in range(k):
        row = line().split()
        need(len(row) == 3 and 1 <= len(row[0]) <= 8 and row[0].islower(), "bad stall")
        need(all(0 <= int(x) <= 1000000000 for x in row[1:]), "number out of range")

need(AT == len(DATA), "extra lines at the end")
