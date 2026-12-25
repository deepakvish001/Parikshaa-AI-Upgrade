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


m, q = ints(2, 1, 40000)
need(m <= 30000, "too many trains")
total = 0
for _ in range(m):
    row = [int(t) for t in line().split()]
    need(len(row) >= 2 and row[0] == len(row) - 1, "bad train")
    need(len(set(row[1:])) == row[0], "a station is repeated")
    need(all(1 <= s <= 100000 for s in row[1:]), "station out of range")
    total += row[0]
need(total <= 50000, "too many halts")
for _ in range(q):
    ints(2, 1, m)

need(AT == len(DATA), "extra lines at the end")
