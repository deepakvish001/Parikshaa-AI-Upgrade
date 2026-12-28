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
    need(len(row) == 2, "n and x")
    n = int(row[0])
    need(1 <= n <= 20000 and 0.1 <= float(row[1]) <= 4, "n from 1 to 20000, x from 0.1 to 4")
    total += n
    for _ in range(n):
        row = line().split()
        need(len(row) == 3 and row[0] in ("exp", "log", "pow"), "a kind and two numbers")
        need(-10 <= float(row[1]) <= 10, "a from -10 to 10")
        lo, hi = (0.01, 10) if row[0] == "log" else (-2, 2)
        need(lo <= float(row[2]) <= hi, "b in its range")
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
