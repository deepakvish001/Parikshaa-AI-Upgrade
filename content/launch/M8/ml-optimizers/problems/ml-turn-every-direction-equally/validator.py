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


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    a = line().split()
    need(len(a) == 7, "seven settings")
    p, q, c, steps, rounds = [int(x) for x in a[:5]]
    need(1 <= p <= 5000 and 1 <= q <= 5000 and 1 <= c <= 5 and 1 <= steps <= 60 and 1 <= rounds <= 12, "sizes are in range")
    need(0 < float(a[5]) <= 1 and 0 <= float(a[6]) < 1, "lr and beta are in range")
    total += p * q * (c + 1)
    need(total <= 60000, "at most 60000 numbers")
    for _ in range(p * (c + 1)):
        row = line().split()
        need(len(row) == q and all(-100 <= float(x) <= 100 for x in row), "q numbers a row, from -100 to 100")

need(AT == len(DATA), "extra lines at the end")
