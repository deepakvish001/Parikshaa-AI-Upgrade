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


t = ints(1, 1, 4)[0]
for _ in range(t):
    row = line().split()
    need(len(row) >= 4, "day")
    cap, p, c, n = map(int, row[:4])
    need(1 <= cap <= 50 and 1 <= p <= 4 and 1 <= c <= 4 and 0 <= n <= 300, "sizes")
    need(len(row) == n + 4, "parcels")
    need(all(-1000000000 <= int(x) <= 1000000000 for x in row[4:]), "value")

need(AT == len(DATA), "extra lines at the end")
