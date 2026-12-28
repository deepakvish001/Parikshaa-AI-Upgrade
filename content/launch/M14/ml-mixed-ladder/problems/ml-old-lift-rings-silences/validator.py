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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 3 and 0.000001 <= float(row[0]) <= 0.999999, "start, s and n")
    s, n = int(row[1]), int(row[2])
    need(1 <= s <= 20 and 1 <= n <= 20000, "s up to 20, n up to 20000")
    total += n
    for _ in range(2):
        rates = line().split()
        need(len(rates) == s and all(0.001 <= float(x) <= 0.999 for x in rates), "s chances from 0.001 to 0.999")
    ints(n, 0, s - 1)
    ints(n, 0, 1)
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
