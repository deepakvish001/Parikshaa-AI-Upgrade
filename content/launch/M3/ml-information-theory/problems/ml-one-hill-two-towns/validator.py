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
    k, c = ints(2, 1, 500)
    need(k <= 6, "K is at most 6")
    total += k * c
    for _ in range(k):
        row = line().split()
        need(len(row) == 3 and row[0].isdigit() and 1 <= int(row[0]) <= 1000000, "people is a whole number from 1 to 1000000")
        need(-100 <= float(row[1]) <= 100 and 0.5 <= float(row[2]) <= 50, "a centre or spread is out of range")
    for _ in range(c):
        row = line().split()
        need(len(row) == 2 and -100 <= float(row[0]) <= 100 and 0.5 <= float(row[1]) <= 50, "a ready curve is out of range")
need(total <= 3000, "the sum of K * C is at most 3000")

need(AT == len(DATA), "extra lines at the end")
